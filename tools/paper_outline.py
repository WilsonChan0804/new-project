# Gives every frame of a sprite sheet a white paper-cutout edge (and a faint grey line
# around it), so the characters look like paper figures standing in the 3D home.
# Usage: python3 tools/paper_outline.py <sheet.png> <cell_w> <cell_h> <out.png> [border_px]
import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd

src, cw, ch, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
bw = int(sys.argv[5]) if len(sys.argv) > 5 else 3
im = np.array(Image.open(src).convert('RGBA')).astype(float)
H, W = im.shape[:2]
res = np.zeros_like(im)
yy, xx = np.mgrid[-bw - 1:bw + 2, -bw - 1:bw + 2]
disc = xx ** 2 + yy ** 2 <= bw ** 2
disc2 = xx ** 2 + yy ** 2 <= (bw + 1.2) ** 2
for y0 in range(0, H, ch):
    for x0 in range(0, W, cw):
        c = im[y0:y0 + ch, x0:x0 + cw]
        a = c[..., 3] / 255
        if a.max() < .1: continue
        m = nd.binary_fill_holes(a > .4)
        paper = nd.binary_dilation(m, structure=disc)
        line = nd.binary_dilation(m, structure=disc2) & ~paper
        o = np.zeros_like(c)
        o[line] = [90, 70, 60, 110]
        o[paper] = [255, 252, 244, 255]
        # the sprite on top of its paper
        al = a[..., None]
        o[..., :3] = c[..., :3] * al + o[..., :3] * (1 - al)
        o[..., 3] = np.maximum(o[..., 3], c[..., 3])
        res[y0:y0 + ch, x0:x0 + cw] = o
Image.fromarray(res.clip(0, 255).astype(np.uint8)).save(out, optimize=True)
print('wrote', out)
