"""A stand-in for Archicad's JSON API, for the uploader's tests.

    python3 stub_archicad.py <port> <version> <files to "publish" from> [nopublish]

API.IsAlive, API.GetProductInfo, and API.PublishPublisherSet, which copies
the given folder's files into outputPath as Archicad's Publisher would.
"""
import json
import os
import shutil
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer

PORT, VERSION, SRC = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
NOPUB = len(sys.argv) > 4 and sys.argv[4] == "nopublish"


class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def do_POST(self):
        b = json.loads(self.rfile.read(int(self.headers.get("Content-Length") or 0)) or b"{}")
        c, p = b.get("command"), b.get("parameters") or {}
        if c == "API.IsAlive":
            out = {"succeeded": True, "result": {"isAlive": True}}
        elif c == "API.GetProductInfo":
            out = {"succeeded": True, "result": {"version": VERSION, "buildNumber": 3001, "languageCode": "INT"}}
        elif c == "API.PublishPublisherSet" and not NOPUB:
            if p.get("publisherSetName") != "LWK Viewer":
                out = {"succeeded": False, "error": {"code": 4, "message": "Publisher set not found"}}
            else:
                dst = p["outputPath"]
                os.makedirs(os.path.join(dst, "LWK Viewer"), exist_ok=True)
                for f in os.listdir(SRC):     # Archicad writes into a folder of the set's name
                    shutil.copy(os.path.join(SRC, f), os.path.join(dst, "LWK Viewer", f))
                out = {"succeeded": True, "result": {}}
        else:
            out = {"succeeded": False, "error": {"code": 1, "message": "Unknown command: %s" % c}}
        data = json.dumps(out).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


HTTPServer(("127.0.0.1", PORT), H).serve_forever()
