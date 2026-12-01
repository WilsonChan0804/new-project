# -*- coding: utf-8 -*-
"""Set one parameter to one value on all selected elements - including
elements inside model groups (parameter must vary by group instance)."""
__title__ = "Set Value (selection)"

from pyrevit import revit, forms, script

import arc_values

doc = revit.doc
output = script.get_output()

elements = [doc.GetElement(i) for i in revit.uidoc.Selection.GetElementIds()]
elements = [e for e in elements if e is not None and e.Category is not None]
if not elements:
    forms.alert("Select the elements first (Tab / window-select works on group "
                "members too).", exitscript=True)

names = arc_values.editable_parameter_names(elements)
name = forms.SelectFromList.show(names, title="Parameter to set (%d elements)" % len(elements),
                                 multiselect=False, button_name="Next")
if not name:
    script.exit()

value = forms.ask_for_string(prompt="Value for '%s':" % name, title="Set Value")
if value is None:
    script.exit()

ok, problems = 0, []
with revit.Transaction("ARC: Set %s" % name):
    for element in elements:
        reason = arc_values.set_value(element, name, value)
        if reason is None:
            ok += 1
        else:
            problems.append([str(element.Id), arc_values.explain(element, name, reason)])

if problems:
    output.print_table(table_data=problems, columns=["ElementId", "Problem"])
forms.alert("'%s' set on %d element(s).%s" % (
    name, ok, "\n%d problem(s) - see output window." % len(problems) if problems else ""),
    title="ARC Tools - Set Value")
