"""LWK Viewer publishing, for the Rhino plugin (and any other Python 3 tool).

Pure standard library, so it runs in Rhino 8's Python 3 as it is, and is
tested on its own (tests_lwk_publish.py). The server side is
/api/admin/projects/<project>/publish-model and .../publish-sheet (refs.py,
app.py): a publisher's token, as the Revit add-in uses.

    c = Client("https://viewer.example.com")
    c.login("me@lwk.com", "passphrase")            # a token for a year
    c.publish_model("SKW", "facade.3dm", source="Rhino: Tower facade.3dm")
    c.publish_sheet("SKW", "facade-E1.pdf", number="FE-01", name="East elevation", set_name="Rhino: Tower facade")
"""
import json
import os
import re
import time

try:                                    # Python 3
    from urllib.request import Request, urlopen
    from urllib.error import HTTPError, URLError
    from urllib.parse import urlencode, quote
except ImportError:                     # IronPython 2 (older Rhino), just in case
    from urllib2 import Request, urlopen, HTTPError, URLError   # noqa: F401
    from urllib import urlencode, quote                          # noqa: F401

VERSION = "2027-04-17"
SETTINGS = "settings.json"


class PublishError(Exception):
    def __init__(self, message, status=0):
        Exception.__init__(self, message)
        self.status = status


def settings_path():
    base = os.environ.get("APPDATA") or os.path.join(os.path.expanduser("~"), ".config")
    return os.path.join(base, "LWKViewer", SETTINGS)


def load_settings(path=None):
    try:
        with open(path or settings_path(), encoding="utf-8-sig") as f:   # (a BOM, if Windows wrote one)
            d = json.load(f)
            return d if isinstance(d, dict) else {}
    except (OSError, ValueError):
        return {}


def save_settings(d, path=None):
    p = path or settings_path()
    folder = os.path.dirname(p)
    if folder and not os.path.isdir(folder):
        os.makedirs(folder)
    tmp = p + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(d, f, indent=1)
    os.replace(tmp, p)


def split_sheet_name(title):
    """A layout called "FE-01 East elevation" -> ("FE-01", "East elevation");
    one with no number in front -> (title, title)."""
    t = re.sub(r"\s+", " ", title or "").strip()
    m = re.match(r"^([A-Za-z]{0,4}[-_ ]?\d[\w.\-/]*)\s*[-:–]?\s+(.+)$", t)
    if m:
        return m.group(1), m.group(2)
    return t or "Sheet", t


class Client(object):
    def __init__(self, server, token="", timeout=600, retries=3, wait=2.0, opener=None):
        self.server = (server or "").rstrip("/")
        if self.server and not re.match(r"^https?://", self.server):
            self.server = "https://" + self.server
        self.token = token or ""
        self.timeout, self.retries, self.wait = timeout, retries, wait
        self.opener = opener or urlopen

    # ---------------------------------------------------------- the wire

    def _request(self, method, path, body=None, headers=None, query=None):
        url = self.server + path + ("?" + urlencode(query) if query else "")
        h = {"User-Agent": "LWK-Viewer-Sync/" + VERSION, "Accept": "application/json"}
        if self.token:
            h["X-Viewer-Token"] = self.token
        h.update(headers or {})
        last = None
        for attempt in range(self.retries + 1):
            data = body() if callable(body) else body
            req = Request(url, data=data, headers=h)
            req.get_method = lambda m=method: m
            try:
                r = self.opener(req, timeout=self.timeout)
                text = r.read().decode("utf-8", "replace")
                return json.loads(text) if text.strip() else {}
            except HTTPError as e:
                text = e.read().decode("utf-8", "replace")
                try:
                    detail = json.loads(text).get("detail") or text
                except ValueError:
                    detail = text[:300] or ("HTTP %d" % e.code)
                if e.code < 500 or attempt == self.retries:
                    raise PublishError(str(detail), e.code)
                last = PublishError(str(detail), e.code)
            except (URLError, OSError) as e:
                last = PublishError("No connection to %s (%s)" % (self.server, getattr(e, "reason", e)))
                if attempt == self.retries:
                    raise last
            time.sleep(self.wait * (2 ** attempt))
        raise last

    def _json(self, method, path, obj):
        return self._request(method, path, json.dumps(obj).encode("utf-8"), {"Content-Type": "application/json"})

    def _file(self, path, query, file_path):
        size = os.path.getsize(file_path)

        def body():
            with open(file_path, "rb") as f:
                return f.read()
        return self._request("POST", path, body, {"Content-Type": "application/octet-stream", "Content-Length": str(size)}, query)

    # ---------------------------------------------------------- calls

    def login(self, email, passphrase):
        d = self._json("POST", "/api/login", {"name": email, "passphrase": passphrase, "long": True})
        self.token = d.get("token") or ""
        if not self.token:
            raise PublishError("The server did not give a token")
        return d

    def me(self):
        return self._request("GET", "/api/me")

    def publish_model(self, project, file_path, source, name="", company="", discipline=""):
        """-> {"ref": {...}, "updated": bool}"""
        q = {"file": os.path.basename(file_path), "source": source, "name": name, "company": company, "discipline": discipline}
        return self._file("/api/admin/projects/%s/publish-model" % quote(project, safe=""), q, file_path)

    def publish_sheet(self, project, file_path, number, name="", set_name=""):
        """-> {"number", "status": added | updated | unchanged}"""
        q = {"file": os.path.basename(file_path), "number": number, "name": name, "set": set_name}
        return self._file("/api/admin/projects/%s/publish-sheet" % quote(project, safe=""), q, file_path)

    def view_url(self, project):
        return "%s/model.html?project=%s" % (self.server, quote(project, safe=""))
