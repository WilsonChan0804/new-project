#! python3
# LWK Viewer: sign in from Rhino 8 (once; the token lasts a year).
# Run it from a toolbar button or an alias - see README.md.
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
for p in (HERE, os.path.join(HERE, "..", "common")):
    if p not in sys.path:
        sys.path.insert(0, p)

import Rhino  # noqa: E402
import Eto.Forms as forms  # noqa: E402
import Eto.Drawing as drawing  # noqa: E402
import lwk_publish as L  # noqa: E402


class LoginDialog(forms.Dialog[bool]):
    def __init__(self, s):
        super().__init__()
        self.Title = "LWK Viewer - sign in"
        self.Padding = drawing.Padding(12)
        self.Resizable = False
        self.server = forms.TextBox(Text=s.get("server") or "")
        self.email = forms.TextBox(Text=s.get("email") or "")
        self.pw = forms.PasswordBox()
        self.project = forms.TextBox(Text=s.get("project") or "")
        ok, cancel = forms.Button(Text="Sign in"), forms.Button(Text="Cancel")
        ok.Click += lambda *a: self.Close(True)
        cancel.Click += lambda *a: self.Close(False)
        self.DefaultButton, self.AbortButton = ok, cancel
        # (from Python, Eto's own conversions to cells and items are not made: they are made here)
        t = forms.TableLayout()
        t.Spacing = drawing.Size(6, 6)
        for label, box in (("Viewer address", self.server), ("Email", self.email), ("Passphrase", self.pw),
                           ("Project (its short name)", self.project)):
            box.Width = 260
            t.Rows.Add(forms.TableRow(forms.TableCell(forms.Label(Text=label)), forms.TableCell(box)))
        btns = forms.StackLayout()
        btns.Orientation = forms.Orientation.Horizontal
        btns.Spacing = 6
        btns.Items.Add(forms.StackLayoutItem(cancel))
        btns.Items.Add(forms.StackLayoutItem(ok))
        t.Rows.Add(forms.TableRow(forms.TableCell(forms.Label()), forms.TableCell(btns)))
        self.Content = t


def run():
    s = L.load_settings()
    dlg = LoginDialog(s)
    if not dlg.ShowModal(Rhino.UI.RhinoEtoApp.MainWindow):
        return
    c = L.Client(dlg.server.Text.strip())
    try:
        d = c.login(dlg.email.Text.strip(), dlg.pw.Text)
    except L.PublishError as e:
        Rhino.UI.Dialogs.ShowMessage("Not signed in: %s" % e, "LWK Viewer")
        return
    s.update({"server": c.server, "email": dlg.email.Text.strip(), "token": c.token,
              "project": dlg.project.Text.strip() or s.get("project") or ""})
    L.save_settings(s)
    Rhino.RhinoApp.WriteLine("LWK Viewer: signed in as %s on %s." % (d.get("name") or s["email"], c.server))


if __name__ == "__main__":
    run()
