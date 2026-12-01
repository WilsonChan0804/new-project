# -*- coding: utf-8 -*-
"""Export instance parameter values to a CSV (open/edit in Excel), including
elements inside model groups. Edit the values, then use 'Import Values'."""
__title__ = "Export Values to CSV"

import os

from pyrevit import revit, forms, script

import arc_params
import arc_values

doc = revit.doc
output = script.get_output()

scope = forms.CommandSwitchWindow.show(
    ["Selected elements", "Visible in active view", "Whole model"],
    message="Which elements?")
if not scope:
    script.exit()

if scope == "Selected elements":
    elements = [doc.GetElement(i) for i in revit.uidoc.Selection.GetElementIds()]
    elements = [e for e in elements if e is not None and e.Category is not None]
    if not elements:
        forms.alert("Select some elements first.", exitscript=True)
else:
    cat_by_name, choices = {}, {}
    for cat_type, cats in arc_params.bindable_categories(doc).items():
        choices[cat_type] = [c.Name for c in cats]
        for c in cats:
            cat_by_name[c.Name] = arc_params.id_value(c.Id)
    picked = forms.SelectFromList.show(choices, title="Pick categories",
                                       group_selector_title="Category type:",
                                       multiselect=True, button_name="Next")
    if not picked:
        script.exit()
    view_id = doc.ActiveView.Id if scope.startswith("Visible") else None
    elements = arc_values.elements_in_categories(doc, [cat_by_name[n] for n in picked], view_id)
    if not elements:
        forms.alert("No elements found.", exitscript=True)

names = arc_values.editable_parameter_names(elements)
params = forms.SelectFromList.show(names, title="Pick parameters to export (%d elements)"
                                   % len(elements), multiselect=True, button_name="Export")
if not params:
    script.exit()

path = forms.save_file(file_ext="csv", default_name="%s_values" % doc.Title)
if not path:
    script.exit()

rows = [arc_values.FIXED_COLUMNS + list(params)]
for element in elements:
    rows.append(arc_values.describe(doc, element)
                + [arc_values.get_value(element, p) for p in params])
arc_values.write_csv(path, rows)

output.print_md("Exported **%d** elements to `%s`" % (len(elements), path))
if forms.alert("Exported %d elements.\n\nEdit the values in Excel (keep the ElementId "
               "column, save as 'CSV UTF-8'), then use 'Import Values'.\n\nOpen the file now?"
               % len(elements), yes=True, no=True):
    os.startfile(path)
