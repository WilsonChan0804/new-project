"""BCF from the server: one consultant model's issues, for Archicad.

    python3 tests_bcf.py
"""
import io
import os
import shutil
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from fastapi import FastAPI  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

import bcfwrite  # noqa: E402
import refs  # noqa: E402
from tests_publish import Core  # noqa: E402

WALL = "7YvctVUKr0kugbFTf53O9L"


def issue(i, rid, status="Open", **kw):
    it = {"id": "it%d" % i, "placement": "3d", "ref_id": rid, "ifc_guid": WALL, "ifc_mm": [3000, 100, 1500],
          "ref_view": {"eye_mm": [3000, -10000, 1600], "target_mm": [3000, 0, 1600], "fov": 50},
          "issue": {"guid": "0000000%d-1111-4222-8333-444444444444" % i, "title": "Issue %d" % i, "status": status,
                    "author": "Ann", "created_at": "2026-12-0%dT10:00:00Z" % (i + 1), "description": "Look here",
                    "comments": [{"id": "c1", "author": "Bo", "text": "Seen it & agreed", "at": "2026-12-02T11:00:00Z"}]}}
    it.update(kw)
    return it


class Store(object):
    def __init__(self, items):
        self.items = items

    def all_items(self):
        return 0, self.items


class Writer(unittest.TestCase):
    def test_issues_of(self):
        items = [issue(1, "r1"), issue(2, "r1", status="Closed"), issue(3, "r2"), issue(4, "r1", deleted=True),
                 dict(issue(5, "r1"), issue={})]
        self.assertEqual([i["id"] for i in bcfwrite.issues_of(items, "r1")], ["it1"])
        self.assertEqual([i["id"] for i in bcfwrite.issues_of(items, "r1", closed=True)], ["it1", "it2"])

    def test_build(self):
        snaps = tempfile.mkdtemp()
        try:
            open(os.path.join(snaps, "s1.jpg"), "wb").write(b"\xff\xd8 picture")
            data, n = bcfwrite.build([issue(1, "r1", snapshot="/snapshots/s1.jpg")], snaps)
        finally:
            shutil.rmtree(snaps)
        self.assertEqual(n, 1)
        z = zipfile.ZipFile(io.BytesIO(data))
        tg = "00000001-1111-4222-8333-444444444444"
        self.assertEqual(sorted(z.namelist()), sorted(["bcf.version", tg + "/markup.bcf", tg + "/viewpoint.bcfv", tg + "/snapshot.jpg"]))
        mk = ET.fromstring(z.read(tg + "/markup.bcf"))
        t = mk.find("Topic")
        self.assertEqual((t.get("Guid"), t.get("TopicStatus"), t.findtext("Title")), (tg, "Open", "Issue 1"))
        self.assertIn("Model position: 3000, 100, 1500 mm", t.findtext("Description"))
        cs = mk.findall("Comment")
        self.assertEqual([c.findtext("Comment") for c in cs], ["Look here", "Seen it & agreed"])
        self.assertEqual(cs[0].get("Guid"), bcfwrite.stable_guid(tg + "|description"))
        self.assertEqual(mk.find("Viewpoints").findtext("Snapshot"), "snapshot.jpg")
        vp = ET.fromstring(z.read(tg + "/viewpoint.bcfv"))
        self.assertEqual(vp.find("Components/Selection/Component").get("IfcGuid"), WALL)
        cam = vp.find("PerspectiveCamera")
        self.assertEqual([cam.find("CameraViewPoint/" + a).text for a in "XYZ"], ["3", "-10", "1.6"])
        self.assertEqual([cam.find("CameraDirection/" + a).text for a in "XYZ"], ["0", "1", "0"])
        self.assertEqual([cam.find("CameraUpVector/" + a).text for a in "XYZ"], ["0", "0", "1"])
        self.assertEqual(len(vp.findall("Lines/Line")), 3)
        self.assertEqual(vp.find("Lines/Line/StartPoint/X").text, "2.5")
        # the same again: the same comment Guids
        data2, _ = bcfwrite.build([issue(1, "r1")])
        cs2 = ET.fromstring(zipfile.ZipFile(io.BytesIO(data2)).read(tg + "/markup.bcf")).findall("Comment")
        self.assertEqual([c.get("Guid") for c in cs2], [c.get("Guid") for c in cs])

    def test_no_position(self):
        it = issue(1, "r1")
        for k in ("ifc_guid", "ifc_mm", "ref_view"):
            it.pop(k)
        data, n = bcfwrite.build([it])
        names = zipfile.ZipFile(io.BytesIO(data)).namelist()
        self.assertFalse(any(x.endswith("viewpoint.bcfv") for x in names))
        self.assertNotIn("<Viewpoints", zipfile.ZipFile(io.BytesIO(data)).read([x for x in names if x.endswith("markup.bcf")][0]).decode())


class Endpoint(unittest.TestCase):
    def setUp(self):
        self.root = tempfile.mkdtemp()
        self.core = Core(self.root)
        self.core.CFG = {"snapshots": None}
        self.core.store_for = lambda pid: Store([issue(1, "abc123def456"), issue(2, "abc123def456", status="Closed"), issue(3, "other")])
        refs.write_refs(self.root, [{"id": "abc123def456", "kind": "ifc", "name": "Archicad Tower", "source": "Archicad: Tower"}])
        a = FastAPI()
        refs.register(a, self.core)
        self.c = TestClient(a)

    def tearDown(self):
        shutil.rmtree(self.root, ignore_errors=True)

    def test_open_then_all(self):
        r = self.c.get("/api/refs/abc123def456/issues.bcfzip", headers={"x-project": "P1"})
        self.assertEqual(r.status_code, 200, r.text)
        self.assertEqual(r.headers["x-issues"], "1")
        self.assertIn('filename="Archicad Tower issues.bcfzip"', r.headers["content-disposition"])
        self.assertEqual(len([n for n in zipfile.ZipFile(io.BytesIO(r.content)).namelist() if n.endswith("markup.bcf")]), 1)
        r = self.c.get("/api/refs/abc123def456/issues.bcfzip?closed=1", headers={"x-project": "P1"})
        self.assertEqual(r.headers["x-issues"], "2")
        self.assertEqual(self.c.get("/api/refs/nope/issues.bcfzip", headers={"x-project": "P1"}).status_code, 404)


if __name__ == "__main__":
    unittest.main()
