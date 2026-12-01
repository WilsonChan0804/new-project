"""Packs the SketchUp extension: python3 plugins/sketchup/build_rbz.py -> plugins/dist/lwk_viewer_sync.rbz
(an .rbz is a zip: the loader .rb at the top, its folder beside it; the tests stay out)."""
import os
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "dist", "lwk_viewer_sync.rbz")
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(HERE, "lwk_viewer_sync.rb"), "lwk_viewer_sync.rb")
    for name in sorted(os.listdir(os.path.join(HERE, "lwk_viewer_sync"))):
        if name.endswith(".rb"):
            # a fixed date, so the same files make the same .rbz
            info = zipfile.ZipInfo("lwk_viewer_sync/" + name, date_time=(2027, 4, 17, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            with open(os.path.join(HERE, "lwk_viewer_sync", name), "rb") as f:
                z.writestr(info, f.read())
print(OUT, os.path.getsize(OUT))
