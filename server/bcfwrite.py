"""BCF 2.1 (.bcfzip) from the server: one consultant model's issues, in that
model's own coordinates, for Archicad's Issue Organizer (or any IFC tool).

The viewer writes BCF in the browser (viewer/bcf.js); this is the same XML,
element for element, for what the Archicad launcher fetches when it publishes
(GET /api/refs/<rid>/issues.bcfzip, refs.py). An issue raised on a
consultant model keeps its point and camera in that model's coordinates
(ifc_mm, ref_view - Z-up millimetres, model.js refFields), so no placement
maths is needed here.
"""
import hashlib
import io
import os
import time
import uuid
import zipfile
from xml.sax.saxutils import escape as _esc

STATUS = {"Open": "Open", "In progress": "In Progress", "Resolved": "Resolved", "Closed": "Closed"}

VERSION_XML = ('<?xml version="1.0" encoding="UTF-8"?>\n'
               '<Version xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" '
               'VersionId="2.1">\n  <DetailedVersion>2.1</DetailedVersion>\n</Version>\n')


def esc(v):
    return _esc("" if v is None else str(v), {'"': "&quot;", "'": "&apos;"})


def iso(v):
    return str(v) if v else time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())


def stable_guid(text):
    """As bcf.js stableGuid in spirit: the same text, the same GUID-shaped id
    (a comment keeps its Guid between exports; the two need not agree, a
    comment's Guid is only compared with what the same writer made)."""
    h = hashlib.sha1(str(text).encode("utf-8")).hexdigest()
    return "%s-%s-4%s-%s%s-%s" % (h[0:8], h[8:12], h[13:16], "89ab"[int(h[16], 16) & 3], h[17:20], h[20:32])


def num(v):
    s = ("%.6f" % float(v)).rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def vec(tag, v, pad="    "):
    return "%s<%s>\n%s  <X>%s</X>\n%s  <Y>%s</Y>\n%s  <Z>%s</Z>\n%s</%s>" % (
        pad, tag, pad, num(v[0]), pad, num(v[1]), pad, num(v[2]), pad, tag)


def markup_xml(item, vp_guid, snap_name):
    iss = item.get("issue") or {}
    tg = iss.get("guid") or item.get("id") or str(uuid.uuid4())
    created = iso(iss.get("created_at") or item.get("created_at"))
    author = iss.get("author") or "LWK Viewer"
    where = []
    if item.get("ifc_guid"):
        where.append("IFC GUID: %s" % item["ifc_guid"])
    if item.get("ifc_mm"):
        where.append("Model position: %s mm (this model's own coordinates)" % ", ".join("%.0f" % float(x) for x in item["ifc_mm"]))
    desc = "\n\n".join(x for x in (iss.get("description"), "\n".join(where)) if x)
    x = '<?xml version="1.0" encoding="UTF-8"?>\n<Markup xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">\n'
    x += '  <Topic Guid="%s" TopicType="Issue" TopicStatus="%s">\n' % (esc(tg), esc(STATUS.get(iss.get("status"), "Open")))
    x += "    <Title>%s</Title>\n" % esc(iss.get("title") or "Issue")
    if iss.get("priority"):
        x += "    <Priority>%s</Priority>\n" % esc(iss["priority"])
    x += "    <CreationDate>%s</CreationDate>\n    <CreationAuthor>%s</CreationAuthor>\n" % (esc(created), esc(author))
    if iss.get("due_date"):
        x += "    <DueDate>%s</DueDate>\n" % esc(iss["due_date"])
    if iss.get("assigned_to"):
        x += "    <AssignedTo>%s</AssignedTo>\n" % esc(iss["assigned_to"])
    if desc:
        x += "    <Description>%s</Description>\n" % esc(desc)
    x += "  </Topic>\n"
    comments = []
    if iss.get("description"):
        comments.append((stable_guid(tg + "|description"), created, author, iss["description"], True))
    for c in iss.get("comments") or []:
        if not isinstance(c, dict) or c.get("deleted") or not str(c.get("text") or "").strip():
            continue
        g = c.get("bcf_guid") or stable_guid(tg + "|" + str(c.get("id") or "%s|%s|%s" % (c.get("author"), c.get("at"), c.get("text"))))
        comments.append((g, iso(c.get("at") or created), c.get("author") or author, c["text"], False))
    for g, at, au, text, with_vp in comments:
        x += '  <Comment Guid="%s">\n    <Date>%s</Date>\n    <Author>%s</Author>\n    <Comment>%s</Comment>\n' % (
            esc(g), esc(at), esc(au), esc(text))
        if with_vp and vp_guid:
            x += '    <Viewpoint Guid="%s"/>\n' % vp_guid
        x += "  </Comment>\n"
    if vp_guid:
        x += '  <Viewpoints Guid="%s">\n    <Viewpoint>viewpoint.bcfv</Viewpoint>\n' % vp_guid
        if snap_name:
            x += "    <Snapshot>%s</Snapshot>\n" % snap_name
        x += "  </Viewpoints>\n"
    return x + "</Markup>\n", tg


def viewpoint_xml(item, guid):
    x = '<?xml version="1.0" encoding="UTF-8"?>\n<VisualizationInfo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" Guid="%s">\n' % guid
    if item.get("ifc_guid"):
        x += ('  <Components>\n    <Selection>\n      <Component IfcGuid="%s"/>\n    </Selection>\n'
              '    <Visibility DefaultVisibility="true"/>\n  </Components>\n') % esc(item["ifc_guid"])
    v = item.get("ref_view") or {}
    eye, tgt = v.get("eye_mm"), v.get("target_mm")
    if eye and tgt and len(eye) == 3 and len(tgt) == 3:
        e = [float(a) / 1000 for a in eye]
        t = [float(a) / 1000 for a in tgt]
        d = [t[i] - e[i] for i in range(3)]
        ln = sum(a * a for a in d) ** 0.5 or 1.0
        d = [a / ln for a in d]
        dot = d[2]
        up = [-d[0] * dot, -d[1] * dot, 1 - d[2] * dot]
        ul = sum(a * a for a in up) ** 0.5
        up = [a / ul for a in up] if ul > 1e-6 else [0, 1, 0]
        x += "  <PerspectiveCamera>\n%s\n%s\n%s\n    <FieldOfView>%s</FieldOfView>\n  </PerspectiveCamera>\n" % (
            vec("CameraViewPoint", e), vec("CameraDirection", d), vec("CameraUpVector", up), num(v.get("fov") or 60))
    p = item.get("ifc_mm")
    if p and len(p) == 3:
        m = [float(a) / 1000 for a in p]
        h = 0.5
        x += "  <Lines>\n"
        for k in range(3):
            a, b = list(m), list(m)
            a[k] -= h
            b[k] += h
            x += "    <Line>\n%s\n%s\n    </Line>\n" % (vec("StartPoint", a, "      "), vec("EndPoint", b, "      "))
        x += "  </Lines>\n"
    return x + "</VisualizationInfo>\n"


def build(items, snapshot_dir=None):
    """-> (bytes of a .bcfzip, number of topics)."""
    buf = io.BytesIO()
    n = 0
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("bcf.version", VERSION_XML)
        for it in items:
            vp_guid = str(uuid.uuid4())
            want_vp = bool(it.get("ifc_guid") or it.get("ifc_mm") or it.get("ref_view"))
            snap, snap_name = None, None
            path = str(it.get("snapshot") or "")
            if snapshot_dir and path.startswith("/snapshots/"):
                f = os.path.join(snapshot_dir, os.path.basename(path))
                if os.path.isfile(f):
                    with open(f, "rb") as fh:
                        snap = fh.read()
                    snap_name = "snapshot.jpg" if f.lower().endswith((".jpg", ".jpeg")) else "snapshot.png"
            xml, tg = markup_xml(it, vp_guid if want_vp else None, snap_name if want_vp else None)
            z.writestr(tg + "/markup.bcf", xml)
            if want_vp:
                z.writestr(tg + "/viewpoint.bcfv", viewpoint_xml(it, vp_guid))
                if snap:
                    z.writestr(tg + "/" + snap_name, snap)
            n += 1
    return buf.getvalue(), n


def issues_of(items, rid, closed=False):
    """A consultant model's issues, oldest first."""
    out = [it for it in items if isinstance(it, dict) and not it.get("deleted") and it.get("ref_id") == rid
           and isinstance(it.get("issue"), dict) and it["issue"].get("title")
           and (closed or (it["issue"].get("status") or "Open") != "Closed")]
    return sorted(out, key=lambda it: str((it.get("issue") or {}).get("created_at") or it.get("created_at") or ""))
