"""The plugins' client against a stand-in server.

    python3 tests_lwk_publish.py
"""
import json
import os
import sys
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import lwk_publish as L  # noqa: E402

SEEN = []
PLAN = {"fail": 0}


class Stub(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def answer(self, code, obj):
        b = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def do_POST(self):
        n = int(self.headers.get("Content-Length") or 0)
        body = self.rfile.read(n)
        SEEN.append((self.path, dict(self.headers), body))
        if PLAN["fail"]:
            PLAN["fail"] -= 1
            return self.answer(503, {"detail": "busy"})
        if self.path == "/api/login":
            d = json.loads(body)
            if d["passphrase"] != "right":
                return self.answer(401, {"detail": "Wrong name or passphrase"})
            return self.answer(200, {"token": "tok-1", "name": "Pat", "long": d.get("long")})
        if self.headers.get("X-Viewer-Token") != "tok-1":
            return self.answer(403, {"detail": "Publishers only"})
        if "/publish-model" in self.path:
            return self.answer(200, {"ref": {"id": "abc", "bytes": len(body)}, "updated": False})
        if "/publish-sheet" in self.path:
            return self.answer(200, {"number": "FE-01", "status": "added"})
        self.answer(404, {"detail": "no"})


class ClientTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.srv = HTTPServer(("127.0.0.1", 0), Stub)
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()
        cls.url = "http://127.0.0.1:%d" % cls.srv.server_port

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()

    def setUp(self):
        del SEEN[:]
        PLAN["fail"] = 0
        self.c = L.Client(self.url, wait=0.01)
        self.tmp = tempfile.mkdtemp()

    def file(self, name, data):
        p = os.path.join(self.tmp, name)
        with open(p, "wb") as f:
            f.write(data)
        return p

    def test_login_long_token(self):
        self.c.login("me@lwk.com", "right")
        self.assertEqual(self.c.token, "tok-1")
        self.assertTrue(json.loads(SEEN[0][2])["long"])
        with self.assertRaises(L.PublishError) as e:
            L.Client(self.url, wait=0.01).login("me@lwk.com", "wrong")
        self.assertEqual((str(e.exception), e.exception.status), ("Wrong name or passphrase", 401))

    def test_publish_model_and_sheet(self):
        self.c.token = "tok-1"
        p = self.file("Tower facade.3dm", b"3D Geometry File Format " + b"x" * 1000)
        d = self.c.publish_model("SKW 2", p, source="Rhino: Tower facade.3dm", name="Tower facade", company="LWK")
        self.assertEqual(d["ref"]["bytes"], 1024)
        path, h, body = SEEN[-1]
        self.assertTrue(path.startswith("/api/admin/projects/SKW%202/publish-model?"), path)
        self.assertIn("source=Rhino%3A+Tower+facade.3dm", path)
        self.assertIn("file=Tower+facade.3dm", path)
        self.assertEqual((h["Content-Type"], h["Content-Length"], h["X-Viewer-Token"]), ("application/octet-stream", "1024", "tok-1"))
        self.assertTrue(h["User-Agent"].startswith("LWK-Viewer-Sync/"))
        q = self.file("E1.pdf", b"%PDF-1.4 hi")
        self.assertEqual(self.c.publish_sheet("SKW", q, "FE-01", "East", "Rhino: Tower facade")["status"], "added")
        self.assertIn("number=FE-01", SEEN[-1][0])

    def test_retry_then_give_up(self):
        self.c.token = "tok-1"
        p = self.file("a.glb", b"glTF....")
        PLAN["fail"] = 2
        self.assertEqual(self.c.publish_model("P", p, "s")["ref"]["id"], "abc")
        self.assertEqual(len(SEEN), 3)                       # two busy answers, then sent again whole
        self.assertEqual(SEEN[-1][2], b"glTF....")
        PLAN["fail"] = 9
        with self.assertRaises(L.PublishError) as e:
            self.c.publish_model("P", p, "s")
        self.assertEqual(e.exception.status, 503)

    def test_no_token_refused_not_retried(self):
        p = self.file("a.glb", b"glTF")
        with self.assertRaises(L.PublishError) as e:
            self.c.publish_model("P", p, "s")
        self.assertEqual(e.exception.status, 403)
        self.assertEqual(len(SEEN), 1)

    def test_no_server(self):
        c = L.Client("http://127.0.0.1:9", wait=0.01, retries=1, timeout=2)
        with self.assertRaises(L.PublishError) as e:
            c.me()
        self.assertIn("No connection", str(e.exception))

    def test_settings_and_names(self):
        p = os.path.join(self.tmp, "x", "settings.json")
        L.save_settings({"server": "v.lwk.com", "token": "t"}, p)
        self.assertEqual(L.load_settings(p)["server"], "v.lwk.com")
        self.assertEqual(L.load_settings(os.path.join(self.tmp, "none.json")), {})
        self.assertEqual(L.Client("viewer.lwk.com").server, "https://viewer.lwk.com")
        self.assertEqual(L.split_sheet_name("FE-01 East elevation"), ("FE-01", "East elevation"))
        self.assertEqual(L.split_sheet_name("A101 - Ground plan"), ("A101", "Ground plan"))
        self.assertEqual(L.split_sheet_name("Typical bay"), ("Typical bay", "Typical bay"))


if __name__ == "__main__":
    unittest.main()
