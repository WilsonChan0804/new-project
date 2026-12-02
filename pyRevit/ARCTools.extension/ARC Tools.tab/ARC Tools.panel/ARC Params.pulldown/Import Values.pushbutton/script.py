# -*- coding: utf-8 -*-
"""Write values from a CSV (made by 'Export Values') back into the model,
including elements inside model groups (the parameter must vary by group
instance). Only cells that differ from the model are written."""
__title__ = "Import Values from CSV"

from pyrevit import revit, forms, script

import arc_params
import arc_values

doc = revit.doc
output = script.get_output()

path = forms.pick_file(file_ext="csv", title="Pick the CSV to import")
if not path:
    script.exit()

try:
    rows = arc_values.read_csv(path)
except arc_values.FileLockedError:
    forms.alert("The CSV is locked by another program (usually Excel).\n\n"
                "Save it, close it in Excel, then run Import Values again.",
                title="ARC Tools - Import Values", exitscript=True)
if len(rows) < 2 or rows[0][0].strip().lstrip(u"﻿") != "ElementId":
    forms.alert("The first column must be 'ElementId' (use a file made by "
                "'Export Values').", exitscript=True)

header = [h.strip() for h in rows[0]]
param_cols = [(i, h) for i, h in enumerate(header)
              if h and h not in arc_values.FIXED_COLUMNS]

changed, unchanged, problems = 0, 0, []
with revit.Transaction("ARC: Import parameter values"):
    for row in rows[1:]:
        try:
            element = doc.GetElement(arc_params.make_element_id(int(row[0])))
        except (ValueError, IndexError):
            continue
        if element is None:
            problems.append([row[0], "-", "element not found (deleted?)"])
            continue
        for i, name in param_cols:
            new = row[i] if i < len(row) else u""
            if arc_values.get_value(element, name) == new:
                unchanged += 1
                continue
            reason = arc_values.set_value(element, name, new)
            if reason is None:
                changed += 1
            else:
                problems.append([row[0], name, arc_values.explain(element, name, reason)])

output.print_md("## Import values - %s" % doc.Title)
output.print_md("Changed: **%d** | Unchanged: %d | Problems: %d"
                % (changed, unchanged, len(problems)))
if problems:
    output.print_table(table_data=problems[:2000],
                       columns=["ElementId", "Parameter", "Problem"])
forms.alert("Changed: %d\nUnchanged: %d\nProblems: %d%s"
            % (changed, unchanged, len(problems),
               "\n\nSee the pyRevit output window for details." if problems else ""),
            title="ARC Tools - Import Values")
