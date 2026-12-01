"""Copying and transferring sheets between sets.

    python3 tests_sets.py
"""
import json
import os
import shutil
import sys
import tempfile
import unittest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import app  # noqa: E402
from fastapi import HTTPException  # noqa: E402


class Sets(unittest.TestCase):
    def setUp(self):
        self.root = tempfile.mkdtemp()
        self._ocr = app.queue_ocr
        app.queue_ocr = lambda root, pdfs: None
        os.makedirs(os.path.join(self.root, "sheets"))
        os.makedirs(os.path.join(self.root, "imported"))
        for n in ("A-101", "A-102"):
            open(os.path.join(self.root, "sheets", n + ".pdf"), "wb").write(b"%PDF-1.4 " + n.encode())
        open(os.path.join(self.root, "imported", "d-1.pdf"), "wb").write(b"%PDF-1.4 imported")
        json.dump({"sheets": [{"number": "A-101", "name": "Plan", "pdf": "sheets/A-101.pdf"},
                              {"number": "A-102", "name": "Section", "pdf": "sheets/A-102.pdf"}]},
                  open(os.path.join(self.root, "manifest.json"), "w"))
        app.write_imported(self.root, [
            {"number": "S-1", "name": "One", "pdf": "imported/d-1.pdf", "page": 1, "external": True, "set": "S1"},
            {"number": "S-2", "name": "Two", "pdf": "imported/d-1.pdf", "page": 2, "external": True, "set": "S1"}])
        app.write_sheet_meta(self.root, {"hidden": {}, "groups": [{"id": "g1", "name": "Plans", "set": "S1", "sheets": ["S-1", "S-2"]}],
                                         "deleted": {}, "order": {}})

    def tearDown(self):
        app.queue_ocr = self._ocr
        shutil.rmtree(self.root, ignore_errors=True)

    def sets(self):
        return {s["number"]: s.get("set") for s in app.read_imported(self.root)}

    def test_transfer(self):
        out = app.transfer_sheets(self.root, ["S-1"], "S2")
        self.assertEqual(out["sheets"], 1)
        self.assertEqual(self.sets(), {"S-1": "S2", "S-2": "S1"})        # the number is kept
        g = app.read_sheet_meta(self.root)["groups"][0]
        self.assertEqual(g["sheets"], ["S-2"])                          # out of the old set's group

    def test_transfer_revit_refused(self):
        with self.assertRaises(HTTPException) as e:
            app.transfer_sheets(self.root, ["A-101"], "S2")
        self.assertEqual(e.exception.status_code, 400)
        with self.assertRaises(HTTPException):
            app.transfer_sheets(self.root, ["S-1"], "  ")

    def test_copy_imported(self):
        out = app.copy_sheets(self.root, ["S-1", "S-2"], "S1")
        nums = [a["number"] for a in out["added"]]
        self.assertEqual(nums, ["S-1 (2)", "S-2 (2)"])
        have = {s["number"]: s for s in app.read_imported(self.root)}
        self.assertEqual(have["S-1 (2)"]["pdf"], "imported/d-1.pdf")
        self.assertEqual(have["S-2 (2)"]["page"], 2)
        self.assertEqual(have["S-1 (2)"]["copied_from"], "S-1")

    def test_copy_revit_frozen(self):
        out = app.copy_sheets(self.root, ["A-101"], "Submission 1")
        a = out["added"][0]
        self.assertEqual(a["number"], "A-101 (2)")
        self.assertTrue(a["pdf"].startswith("imported/A-101-"))
        full = os.path.join(self.root, a["pdf"])
        self.assertEqual(open(full, "rb").read(), b"%PDF-1.4 A-101")
        # a later publish changing the Revit PDF does not change the copy
        open(os.path.join(self.root, "sheets", "A-101.pdf"), "wb").write(b"%PDF-1.4 new")
        self.assertEqual(open(full, "rb").read(), b"%PDF-1.4 A-101")

    def test_delete_source_set_keeps_shared_pdf(self):
        app.copy_sheets(self.root, ["S-1"], "Copy")
        before = app.read_imported(self.root)
        keep = [s for s in before if s.get("set") != "S1"]
        app.write_imported(self.root, keep)
        app.drop_unused_pdfs(self.root, before, keep)
        self.assertTrue(os.path.isfile(os.path.join(self.root, "imported", "d-1.pdf")))



class FakeStore(object):
    def __init__(self, items):
        self.items = dict((it["id"], it) for it in items)

    def all_items(self):
        return 0, list(self.items.values())

    def put(self, it):
        self.items[it["id"]] = it


class Register(unittest.TestCase):
    """The sheet register: imported sheets renamed from an Excel table."""

    def setUp(self):
        Sets.setUp(self)
        have = app.read_imported(self.root)
        have.append({"number": "S-3", "name": "Three", "pdf": "imported/d-1.pdf", "page": 3, "external": True, "set": "S1"})
        app.write_imported(self.root, have)
        meta = app.read_sheet_meta(self.root)
        meta["hidden"] = {"S-2": {"by": "x"}}
        meta["order"] = {"S1": ["S-3", "S-1", "S-2"]}
        app.write_sheet_meta(self.root, meta)
        self.store = FakeStore([{"id": "m1", "sheet": "S-1"}, {"id": "m2", "sheet": "S-2"}, {"id": "m3", "sheet": "A-101"}])
        self._st = app.store_for
        app.store_for = lambda pid: self.store
        import queries
        self.q, self._q = [], queries.rename_sheet_refs
        queries.rename_sheet_refs = lambda core, pid, old, new: self.q.append((old, new))

    def tearDown(self):
        import queries
        queries.rename_sheet_refs = self._q
        app.store_for = self._st
        Sets.tearDown(self)

    def reg(self, rows):
        """Our own register, filled in: rows of (current number, new number, new name)."""
        import tasks
        x = app.register_xlsx("S1", app._set_sheets(self.root, "S1", ["S-3", "S-1", "S-2"]))
        got = tasks.read_xlsx(x)
        out = [r[:6] + [""] * (6 - len(r)) for r in got]
        for r in out[3:]:
            for cur, nn, nm in rows:
                if r[1] == cur:
                    r[3], r[4] = nn, nm
        return out

    def test_register_round_trip(self):
        import tasks
        x = app.register_xlsx("S1", app._set_sheets(self.root, "S1", ["S-3", "S-1", "S-2"]))
        rows = tasks.read_xlsx(x)
        self.assertEqual(rows[2][:5], app.REG_HEAD[:5])
        self.assertEqual([r[1] for r in rows[3:]], ["S-3", "S-1", "S-2"])     # the list's order
        self.assertEqual(rows[3][5], "imported/d-1.pdf#3")                    # the key
        self.assertIn('hidden="1"', __import__("zipfile").ZipFile(__import__("io").BytesIO(x)).read("xl/worksheets/sheet1.xml").decode())
        reg = app.read_register(rows)
        self.assertTrue(reg["ours"])
        self.assertEqual(len(reg["rows"]), 3)

    def test_match_rename_and_swap(self):
        reg = app.read_register(self.reg([("S-1", "S-2", ""), ("S-2", "S-1", "Two renamed"), ("S-3", "", "Three B")]))
        plan = app.register_plan(self.root, "S1", ["S-3", "S-1", "S-2"], reg["rows"], "match")
        self.assertEqual((plan["changes"], plan["clashes"]), (3, 0))
        out = app.rename_many("P", self.root, [p for p in plan["plan"] if p["status"] == "ok"])
        have = dict((s["page"], (s["number"], s["name"])) for s in app.read_imported(self.root))
        self.assertEqual(have, {1: ("S-2", "One"), 2: ("S-1", "Two renamed"), 3: ("S-3", "Three B")})
        self.assertEqual(out["renamed"], 2)
        # the markups swapped with their sheets, a Revit sheet's untouched
        self.assertEqual({k: v["sheet"] for k, v in self.store.items.items()}, {"m1": "S-2", "m2": "S-1", "m3": "A-101"})
        # sheet_meta: the hidden mark, the group and the order follow the sheets
        meta = app.read_sheet_meta(self.root)
        self.assertEqual(list(meta["hidden"]), ["S-1"])                  # page 2 was hidden; it is S-1 now
        self.assertEqual(meta["order"]["S1"], ["S-3", "S-2", "S-1"])
        self.assertEqual(meta["groups"][0]["sheets"], ["S-2", "S-1"])
        # the query pictures by way of names no sheet has
        ends = dict((o, n) for o, n in self.q if not o.startswith("\x01"))
        self.assertEqual(sorted(n for o, n in self.q if o.startswith("\x01")), ["S-1", "S-2"])
        self.assertEqual(len(self.q), 4)
        self.assertEqual(set(ends), {"S-1", "S-2"})

    def test_clash_refused(self):
        reg = app.read_register(self.reg([("S-1", "A-101", ""), ("S-3", "S-2", "")]))
        plan = app.register_plan(self.root, "S1", None, reg["rows"], "match")
        st = dict((p["from"]["number"], p["status"]) for p in plan["plan"])
        self.assertEqual(st, {"S-1": "clash", "S-2": "unchanged", "S-3": "clash"})
        with self.assertRaises(HTTPException) as e:
            app.rename_many("P", self.root, [p for p in plan["plan"] if p["status"] == "clash"])
        self.assertEqual(e.exception.status_code, 409)
        self.assertEqual(sorted(s["number"] for s in app.read_imported(self.root)), ["S-1", "S-2", "S-3"])   # nothing changed

    def test_refused_row_keeps_its_number(self):
        # S-3 -> A-101 is refused, so S-3 keeps its number and S-1 -> S-3 is refused too
        reg = app.read_register(self.reg([("S-3", "A-101", ""), ("S-1", "S-3", "")]))
        plan = app.register_plan(self.root, "S1", None, reg["rows"], "match")
        st = dict((p["from"]["number"], (p["status"], p.get("why"))) for p in plan["plan"])
        self.assertEqual(st["S-3"][0], "clash")
        self.assertEqual(st["S-1"], ("clash", "two sheets would have this number"))
        self.assertEqual(plan["changes"], 0)

    def test_order_mode_outside_table(self):
        rows = [["LWK Drawing list"], [], ["Dwg No.", "Drawing Title", "Rev"],
                ["PL-01", "Ground floor plan", "A"], ["PL-02", "First floor plan", "A"], [101.0, "", ""], ["", "", ""], ["X-9", "Too many", ""]]
        rows[5][0] = "101.0"
        reg = app.read_register(rows)
        self.assertFalse(reg["ours"])
        self.assertEqual([r["number"] for r in reg["rows"]], ["PL-01", "PL-02", "101", "X-9"])
        plan = app.register_plan(self.root, "S1", ["S-3", "S-1", "S-2"], reg["rows"], "order")
        self.assertEqual([(p["from"]["number"], p["to"]["number"], p["to"]["name"]) for p in plan["plan"]],
                         [("S-3", "PL-01", "Ground floor plan"), ("S-1", "PL-02", "First floor plan"), ("S-2", "101", "Two")])
        self.assertEqual(plan["extra_rows"], 1)
        fewer = app.register_plan(self.root, "S1", ["S-3", "S-1", "S-2"], reg["rows"][:1], "order")
        self.assertEqual([p["status"] for p in fewer["plan"]], ["ok", "unchanged", "unchanged"])

    def test_match_unmatched_rows(self):
        rows = self.reg([])
        rows.append(["9", "Z-404", "Nowhere", "Z-405", "", ""])
        rows.append(["10", "A-101", "Plan", "A-999", "", ""])
        plan = app.register_plan(self.root, "S1", None, app.read_register(rows)["rows"], "match")
        self.assertEqual([(u["cur"], u["why"]) for u in plan["unmatched"]], [("Z-404", "none"), ("A-101", "revit")])
        self.assertEqual(plan["changes"], 0)

    def test_header_not_found(self):
        with self.assertRaises(HTTPException):
            app.read_register([["a", "b"], ["c", "d"]])

    def test_rekey_single_rename(self):
        meta = app.rekey_sheet_meta(app.read_sheet_meta(self.root), {"S-2": "S-20"})
        self.assertEqual(list(meta["hidden"]), ["S-20"])
        self.assertEqual(meta["order"]["S1"], ["S-3", "S-1", "S-20"])

if __name__ == "__main__":
    unittest.main()
