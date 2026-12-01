#! python3
# LWK Viewer: publish this Rhino 8 model (and, if you like, its layouts as
# PDF sheets) to the viewer's 3D page, as the Revit add-in publishes.
# Publishing again replaces the model where it was placed.
import os
import sys
import tempfile
import webbrowser

HERE = os.path.dirname(os.path.abspath(__file__))
for p in (HERE, os.path.join(HERE, "..", "common")):
    if p not in sys.path:
        sys.path.insert(0, p)

import Rhino  # noqa: E402
import scriptcontext as sc  # noqa: E402
import rhinoscriptsyntax as rs  # noqa: E402
import lwk_publish as L  # noqa: E402

DOC_KEY = "lwk_viewer_project"


def say(msg):
    Rhino.RhinoApp.WriteLine("LWK Viewer: " + msg)
    Rhino.RhinoApp.Wait()


def objects_to_send(selected_only):
    doc = sc.doc
    s = Rhino.DocObjects.ObjectEnumeratorSettings()
    s.NormalObjects, s.LockedObjects, s.HiddenObjects = True, True, False
    s.VisibleFilter = True
    s.IncludeLights, s.IncludeGrips = False, False
    objs = [o for o in doc.Objects.GetObjectList(s) if o.Visible and (not selected_only or o.IsSelected(False))]
    return objs


def write_3dm(path, objs):
    """Only these objects, with their render meshes (so the viewer can draw
    surfaces and polysurfaces, not only meshes)."""
    doc = sc.doc
    from System.Collections.Generic import List
    Rhino.DocObjects.RhinoObject.GetRenderMeshes(List[Rhino.DocObjects.RhinoObject](objs), True, False)
    was = [o.Id for o in doc.Objects.GetSelectedObjects(False, False)]
    doc.Objects.UnselectAll()
    for o in objs:
        doc.Objects.Select(o.Id, True, True, True)
    o = Rhino.FileIO.FileWriteOptions()
    o.WriteSelectedObjectsOnly = True
    o.IncludeRenderMeshes = True
    o.IncludePreviewImage = False
    o.SuppressDialogBoxes = True
    ok = doc.WriteFile(path, o)
    doc.Objects.UnselectAll()
    for i in was:
        doc.Objects.Select(i, True, True, True)
    doc.Views.Redraw()
    return ok


def write_glb(path, objs):
    doc = sc.doc
    doc.Objects.UnselectAll()
    for o in objs:
        doc.Objects.Select(o.Id, True, True, True)
    ok = Rhino.RhinoApp.RunScript('_-Export "%s" _Enter _Enter' % path, False)
    doc.Objects.UnselectAll()
    return ok and os.path.isfile(path)


def layout_pdf(page, path, dpi=300):
    cap = Rhino.Display.ViewCaptureSettings(page, dpi)
    pdf = Rhino.FileIO.FilePdf.Create()
    pdf.AddPage(cap)
    pdf.Write(path)
    return os.path.isfile(path)


def run():
    s = L.load_settings()
    if not s.get("token") or not s.get("server"):
        rs.MessageBox("Sign in first: run LWKViewerLogin.", 0, "LWK Viewer")
        return
    doc = sc.doc
    if not doc.Path:
        rs.MessageBox("Save the model first: its file name names it in the viewer.", 0, "LWK Viewer")
        return
    project = rs.StringBox("The viewer project to publish to (its short name)", doc.Strings.GetValue(DOC_KEY) or s.get("project") or "",
                           "LWK Viewer")
    if not project:
        return
    what = rs.ListBox(["Everything visible", "Only the selected objects"], "What to publish", "LWK Viewer", "Everything visible")
    if not what:
        return
    fmt = rs.ListBox(["Rhino .3dm (layers and attributes kept)", "glTF .glb (smaller, colours only)"], "As", "LWK Viewer",
                     "Rhino .3dm (layers and attributes kept)")
    if not fmt:
        return
    pages = list(doc.Views.GetPageViews())
    chosen = []
    if pages:
        ticks = rs.CheckListBox([(p.PageName, False) for p in pages], "Layouts to publish as PDF sheets too (optional)", "LWK Viewer")
        chosen = [p for p, (_, on) in zip(pages, ticks or []) if on]
    objs = objects_to_send(what.startswith("Only"))
    if not objs:
        rs.MessageBox("Nothing to publish: no visible (or selected) objects.", 0, "LWK Viewer")
        return
    doc.Strings.SetString(DOC_KEY, project)
    s["project"] = project
    L.save_settings(s)
    stem = os.path.splitext(os.path.basename(doc.Path))[0]
    source = "Rhino: " + os.path.basename(doc.Path)
    tmp = tempfile.mkdtemp(prefix="lwk-")
    ext = ".glb" if fmt.startswith("glTF") else ".3dm"
    out = os.path.join(tmp, stem + ext)
    say("writing %d objects ..." % len(objs))
    ok = write_glb(out, objs) if ext == ".glb" else write_3dm(out, objs)
    if not ok:
        rs.MessageBox("The model could not be written to %s." % out, 0, "LWK Viewer")
        return
    mb = os.path.getsize(out) / 1048576.0
    c = L.Client(s["server"], s["token"])
    say("uploading %s (%.1f MB) to %s ..." % (os.path.basename(out), mb, project))
    try:
        d = c.publish_model(project, out, source=source, name=stem, company="LWK", discipline="")
        say("%s: %s (version %s)." % (stem, "updated" if d.get("updated") else "added", d["ref"].get("version", 1)))
        for page in chosen:
            num, name = L.split_sheet_name(page.PageName)
            pdf = os.path.join(tmp, "%s.pdf" % num.replace("/", "-"))
            if not layout_pdf(page, pdf):
                say("layout %s: no PDF made, left out." % page.PageName)
                continue
            r = c.publish_sheet(project, pdf, number=num, name=name, set_name=source)
            say("sheet %s: %s." % (num, r.get("status")))
    except L.PublishError as e:
        if e.status in (401, 403):
            rs.MessageBox("Not published: %s\n\nSign in again (LWKViewerLogin), or ask a project admin to make you Publisher on %s."
                          % (e, project), 0, "LWK Viewer")
        else:
            rs.MessageBox("Not published: %s" % e, 0, "LWK Viewer")
        return
    if rs.MessageBox("Published to %s.\n\nOpen it in the viewer?" % project, 4, "LWK Viewer") == 6:
        webbrowser.open(c.view_url(project))


if __name__ == "__main__":
    run()
