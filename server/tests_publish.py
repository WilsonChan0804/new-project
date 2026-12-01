"""Publishing from the Rhino and SketchUp plugins: models and sheets.

    python3 tests_publish.py
"""
import json
import os
import shutil
import struct
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from fastapi import FastAPI, HTTPException  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

import refs  # noqa: E402


def glb(tag=b"x"):
    js = json.dumps({"asset": {"version": "2.0", "generator": tag.decode()}}).encode()
    js += b" " * ((4 - len(js) % 4) % 4)
    return b"glTF" + struct.pack("<II", 2, 12 + 8 + len(js)) + struct.pack("<I", len(js)) + b"JSON" + js


DM = b"3D Geometry File Format        8" + b"\0" * 64


class Who(object):
    def __init__(self, name="Pat", uid=7):
        self.name, self.uid, self.site_admin = name, uid, False


class Core(object):
    RANK = {"viewer": 0, "member": 1, "publisher": 2, "admin": 3}

    def __init__(self, root):
        self.root, self.allow = root, True

    def project_dir(self, pid):
        return self.root if pid == "P1" else None

    def _upload_target(self, request, pid, token):
        if token != "pub" or not self.allow:
            raise HTTPException(status_code=403, detail="Publishers only")
        return self.root

    def who(self, request, token=""):
        return Who()

    def require_project(self, request, pid, need, token):
        return Who(), "admin"

    def project_root_for(self, pid):
        return self.root

    def node_bin(self):
        return None


class PublishModel(unittest.TestCase):
    def setUp(self):
        self.root = tempfile.mkdtemp()
        self.core = Core(self.root)
        a = FastAPI()
        refs.register(a, self.core)
        self.c = TestClient(a)

    def tearDown(self):
        shutil.rmtree(self.root, ignore_errors=True)

    def pub(self, body, file="Tower facade.glb", source="Rhino: Tower facade.3dm", token="pub", **q):
        q.update({"file": file, "source": source})
        return self.c.post("/api/admin/projects/P1/publish-model", params=q, content=body,
                           headers={"X-Viewer-Token": token, "content-type": "application/octet-stream"})

    def test_token_needed(self):
        self.assertEqual(self.pub(glb(), token="").status_code, 403)
        r = self.c.post("/api/admin/projects/NOPE/publish-model", params={"file": "a.glb"}, content=glb(),
                        headers={"X-Viewer-Token": "pub"})
        self.assertEqual(r.status_code, 404)

    def test_new_then_replaced_in_place(self):
        r = self.pub(glb(b"one"), name="Tower facade", company="LWK", discipline="Facade")
        self.assertEqual(r.status_code, 200, r.text)
        d = r.json()
        self.assertFalse(d["updated"])
        ref = d["ref"]
        self.assertEqual((ref["kind"], ref["format"], ref["status"], ref["version"]), ("mesh", "glb", "ready", 1))
        self.assertEqual(ref["source"], "Rhino: Tower facade.3dm")
        # someone places it
        rs = refs.read_refs(self.root)
        rs[0]["placement"] = refs.placement_of({"mode": "shared", "x": 1200, "rot": 15})
        refs.write_refs(self.root, rs)
        # published again, now as .3dm: the same model, its placement kept, the old file gone
        d2 = self.pub(DM, file="Tower facade.3dm").json()
        self.assertTrue(d2["updated"])
        r2 = d2["ref"]
        self.assertEqual((r2["id"], r2["format"], r2["version"]), (ref["id"], "3dm", 2))
        self.assertEqual((r2["placement"]["mode"], r2["placement"]["x"], r2["placement"]["rot"]), ("shared", 1200, 15))
        self.assertEqual(r2["name"], "Tower facade")
        files = sorted(os.listdir(os.path.join(self.root, "refs")))
        self.assertEqual(files, [ref["id"] + ".3dm"])
        self.assertEqual(len(refs.read_refs(self.root)), 1)
        # another source: a model of its own
        d3 = self.pub(glb(), source="SketchUp: Podium.skp").json()
        self.assertFalse(d3["updated"])
        self.assertEqual(len(refs.read_refs(self.root)), 2)

    def test_wrong_files(self):
        self.assertEqual(self.pub(b"hello there", file="x.glb").status_code, 400)
        self.assertEqual(self.pub(glb(), file="x.obj").status_code, 400)
        self.assertEqual(os.listdir(os.path.join(self.root, "refs")), [])          # nothing left behind
        out = json.dumps({"asset": {"version": "2.0"}, "buffers": [{"uri": "x.bin"}]}).encode()
        r = self.pub(out, file="x.gltf")
        self.assertEqual(r.status_code, 400)
        self.assertIn("other files", r.json()["detail"])

    def test_upload_from_the_page(self):
        r = self.c.post("/api/refs/upload", params={"file": "massing.glb", "name": "Massing"}, content=glb(),
                        headers={"X-Viewer-Token": "x", "x-project": "P1"})
        self.assertEqual(r.status_code, 200, r.text)
        self.assertEqual(r.json()["ref"]["placement"]["mode"], "fit")
        rid = r.json()["ref"]["id"]
        self.assertEqual(self.c.delete("/api/refs/" + rid, headers={"x-project": "P1"}).status_code, 200)
        self.assertEqual(os.listdir(os.path.join(self.root, "refs")), [])


class PublishSheet(unittest.TestCase):
    def setUp(self):
        import app
        self.app = app
        self.root = tempfile.mkdtemp()
        self._saved = (app.project_dir, app._upload_target, app.who, app.queue_ocr)
        app.project_dir = lambda pid: self.root if pid == "P1" else None
        app._upload_target = lambda req, pid, tok: self.root
        app.who = lambda req, tok="": Who()
        app.queue_ocr = lambda root, pdfs: None
        json.dump({"sheets": [{"number": "A-101", "name": "Plan", "pdf": "sheets/A-101.pdf"}]},
                  open(os.path.join(self.root, "manifest.json"), "w"))
        self.c = TestClient(app.app)

    def tearDown(self):
        a = self.app
        a.project_dir, a._upload_target, a.who, a.queue_ocr = self._saved
        shutil.rmtree(self.root, ignore_errors=True)

    def put(self, body, number, name="Elevation", set="Rhino: Tower facade"):
        return self.c.post("/api/admin/projects/P1/publish-sheet", params={"set": set, "number": number, "name": name, "file": "E1.pdf"},
                           content=body, headers={"X-Viewer-Token": "pub"})

    def test_added_unchanged_updated(self):
        r = self.put(b"%PDF-1.4 one", "FE-01")
        self.assertEqual(r.json(), {"number": "FE-01", "status": "added"}, r.text)
        have = self.app.read_imported(self.root)
        self.assertEqual((have[0]["set"], have[0]["name"]), ("Rhino: Tower facade", "Elevation"))
        pdf1 = have[0]["pdf"]
        self.assertEqual(self.put(b"%PDF-1.4 one", "FE-01").json()["status"], "unchanged")
        self.assertEqual(self.put(b"%PDF-1.4 two", "FE-01", name="Elevation East").json()["status"], "updated")
        have = self.app.read_imported(self.root)
        self.assertEqual(len(have), 1)
        self.assertEqual(have[0]["name"], "Elevation East")
        self.assertNotEqual(have[0]["pdf"], pdf1)
        self.assertFalse(os.path.exists(os.path.join(self.root, pdf1)))           # the old drawing goes
        self.assertEqual(sorted(os.listdir(os.path.join(self.root, "imported"))), [have[0]["pdf"].split("/")[1]])

    def test_refused(self):
        self.assertEqual(self.put(b"not a pdf", "FE-02").status_code, 400)
        self.assertEqual(self.put(b"%PDF-1.4", "").status_code, 400)
        self.assertEqual(self.put(b"%PDF-1.4", "A-101").status_code, 409)          # a Revit sheet's number
        self.put(b"%PDF-1.4 x", "FE-03", set="SketchUp: Podium")
        self.assertEqual(self.put(b"%PDF-1.4 y", "FE-03").status_code, 409)        # taken in another set


if __name__ == "__main__":
    unittest.main()
