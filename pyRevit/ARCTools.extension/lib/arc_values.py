# -*- coding: utf-8 -*-
"""Read / write instance parameter values, including on elements inside
model groups (works when the parameter has 'Values can vary by group
instance' turned on). Used by Export Values / Import Values / Set Value."""
import System
from System.IO import File
from System.Text import UTF8Encoding

from Autodesk.Revit.DB import (
    ElementId,
    ElementMulticategoryFilter,
    FilteredElementCollector,
    StorageType,
)
from System.Collections.Generic import List

import arc_params

FIXED_COLUMNS = ["ElementId", "Category", "Family", "Type", "Group"]
YES = ("yes", "y", "true", "1", u"是")
NO = ("no", "n", "false", "0", u"否")


# ---------------------------------------------------------------------------
# Collecting elements
# ---------------------------------------------------------------------------
def elements_in_categories(doc, category_ids, view_id=None):
    ids = List[ElementId]([arc_params.make_element_id(c) for c in category_ids])
    collector = (FilteredElementCollector(doc, view_id) if view_id is not None
                 else FilteredElementCollector(doc))
    return list(collector.WhereElementIsNotElementType()
                .WherePasses(ElementMulticategoryFilter(ids)))


def editable_parameter_names(elements):
    """Names of writable, non-ElementId instance parameters found on elements."""
    names = set()
    for element in elements:
        for param in element.Parameters:
            if param.IsReadOnly or param.StorageType in (StorageType.ElementId,
                                                         getattr(StorageType, "None")):
                continue
            names.add(param.Definition.Name)
    return sorted(names)


def describe(doc, element):
    """Values for FIXED_COLUMNS."""
    family = type_name = ""
    type_elem = doc.GetElement(element.GetTypeId())
    if type_elem is not None:
        type_name = type_elem.Name if hasattr(type_elem, "Name") else ""
        family = getattr(type_elem, "FamilyName", "") or ""
    group = ""
    if element.GroupId != ElementId.InvalidElementId:
        group_elem = doc.GetElement(element.GroupId)
        group = group_elem.Name if group_elem is not None else ""
    return [str(arc_params.id_value(element.Id)),
            element.Category.Name if element.Category else "",
            family, type_name, group]


# ---------------------------------------------------------------------------
# Reading / writing one value
# ---------------------------------------------------------------------------
def get_value(element, name):
    param = element.LookupParameter(name)
    if param is None or not param.HasValue:
        return ""
    if param.StorageType == StorageType.String:
        return param.AsString() or ""
    return param.AsValueString() or ""


def set_value(element, name, text):
    """Set parameter `name` from display text. Returns None if OK, else reason."""
    param = element.LookupParameter(name)
    if param is None:
        return "parameter not on this element"
    if param.IsReadOnly:
        return "read-only"
    if element.GroupId != ElementId.InvalidElementId and not _varies(param):
        # Never touch locked group members: Revit could ungroup them.
        return ("element is in a group and '%s' does not vary by group instance "
                "(use the 'Vary By Group' button first)" % name)
    try:
        storage = param.StorageType
        if storage == StorageType.String:
            param.Set(text)
        elif storage == StorageType.Integer:
            low = text.strip().lower()
            if low in YES:
                param.Set(1)
            elif low in NO or low == "":
                param.Set(0)
            elif not param.SetValueString(text):
                param.Set(int(float(text)))
        elif storage == StorageType.Double:
            if text.strip() == "":
                return "empty value for a number"
            if not param.SetValueString(text):
                param.Set(float(text))
        else:
            return "this kind of parameter (e.g. Material) cannot be set from text"
    except Exception as ex:
        return str(ex)
    return None


def _varies(param):
    try:
        return bool(param.Definition.VariesAcrossGroups)
    except Exception:
        return False


def explain(element, name, reason):
    """Kept for the scripts; set_value already returns a clear reason."""
    return reason


# ---------------------------------------------------------------------------
# CSV (UTF-8 with BOM so Excel shows Chinese text correctly)
# ---------------------------------------------------------------------------
def _csv_cell(value):
    value = u"%s" % (value if value is not None else "")
    if any(ch in value for ch in u'",\r\n'):
        value = u'"%s"' % value.replace(u'"', u'""')
    return value


def write_csv(path, rows):
    text = u"\r\n".join(u",".join(_csv_cell(c) for c in row) for row in rows)
    File.WriteAllText(path, text, UTF8Encoding(True))


class FileLockedError(Exception):
    pass


def _read_text_shared(path):
    """Read a text file even while Excel has it open (Excel locks it for
    writing; we open with FileShare.ReadWrite). Handles UTF-8 (with or
    without BOM) and falls back to the Windows ANSI code page for files
    Excel saved as plain 'CSV' instead of 'CSV UTF-8'."""
    from System.IO import FileAccess, FileMode, FileShare, FileStream, IOException, MemoryStream
    from System.Text import Encoding
    try:
        stream = FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite)
    except IOException:
        raise FileLockedError(path)
    try:
        buffer = MemoryStream()
        stream.CopyTo(buffer)
        data = buffer.ToArray()
    finally:
        stream.Close()
    start = 3 if (len(data) >= 3 and data[0] == 0xEF and data[1] == 0xBB
                  and data[2] == 0xBF) else 0
    try:
        return UTF8Encoding(False, True).GetString(data, start, len(data) - start)
    except Exception:  # not valid UTF-8 -> Excel's plain "CSV" (ANSI)
        return Encoding.Default.GetString(data)


def read_csv(path):
    """Simple RFC-4180 reader. Returns list of rows (lists of unicode)."""
    text = _read_text_shared(path)
    rows, row, cell, quoted, i = [], [], [], False, 0
    n = len(text)
    while i < n:
        ch = text[i]
        if quoted:
            if ch == u'"':
                if i + 1 < n and text[i + 1] == u'"':
                    cell.append(u'"')
                    i += 1
                else:
                    quoted = False
            else:
                cell.append(ch)
        elif ch == u'"':
            quoted = True
        elif ch == u',':
            row.append(u"".join(cell))
            cell = []
        elif ch in u'\r\n':
            if ch == u'\r' and i + 1 < n and text[i + 1] == u'\n':
                i += 1
            row.append(u"".join(cell))
            rows.append(row)
            row, cell = [], []
        else:
            cell.append(ch)
        i += 1
    if cell or row:
        row.append(u"".join(cell))
        rows.append(row)
    return [r for r in rows if any(c.strip() for c in r)]
