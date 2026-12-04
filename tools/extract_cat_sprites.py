# Cuts the two cats out of the AI sprite sheet into clean 128x104-cell sheets.
# Frames of one animation are lined up on the head/upper body (not on their outline),
# so only the legs and tail move between frames. Looping animations get generated
# in-between frames for smoother motion. Also writes a .json map of the frames.
# Usage: python3 tools/extract_cat_sprites.py <sheet.webp> <out_dir>
import sys, os, json, numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0, os.path.dirname(__file__))
from inbetween import expand_cycle
src = np.array(Image.open(sys.argv[1]).convert('RGB')).astype(float)
BG = np.array([40, 30, 40.])

def cut(box, keep_dust=False):
    x0, y0, x1, y1 = box
    c = src[y0:y1, x0:x1]
    mx = c.max(2)
    m = mx > 80
    lab, n = nd.label(nd.binary_dilation(m, iterations=1))
    sizes = nd.sum(m, lab, range(1, n + 1))
    keep = lab == int(np.argmax(sizes)) + 1   # the cat only: no text, dust or effects
    region = nd.binary_fill_holes(keep)
    core = nd.binary_fill_holes(m & region)
    a = np.clip((mx - 50) / 50, 0, 1)
    a = np.where(core, np.maximum(a, nd.binary_erosion(core, iterations=1) * 1.0), a)
    a = np.where(region, a, 0)
    rgb = np.clip(np.where(a[..., None] > .01, (c - (1 - a[..., None]) * BG) / np.maximum(a[..., None], .01), 0), 0, 255)
    return np.dstack([rgb, a * 255]).astype(np.uint8)   # full box, not trimmed

def boxes(dy):
    B = {}
    cols = {'idle': [(415, 515), (538, 638), (658, 758), (776, 872)],
            'walk': [(418, 526), (538, 642), (658, 758), (774, 878)],
            'run': [(410, 530), (530, 650), (650, 768), (768, 888)]}
    rows = {'idle': (42, 132), 'walk': (138, 216), 'run': (222, 298)}
    for i, k in enumerate(cols):
        B[k] = [(a, rows[k][0] + dy[i], b, rows[k][1] + dy[i]) for a, b in cols[k]]
    dr = [(88, 170), (170, 245), (245, 322)]
    for k, (a, b) in {'down': (945, 1020), 'left': (1065, 1185), 'right': (1220, 1340), 'up': (1385, 1455)}.items():
        B[k] = [(a, r0 + dy[3], b, r1 + dy[3]) for r0, r1 in dr]
    # actions start below the "Other Useful Actions" heading, which runs above sit/lie/happy
    for k, (a, top, b) in {'sit': (325, 346, 445), 'lie': (515, 346, 670), 'happy': (774, 340, 905), 'meow': (985, 332, 1115), 'sleep': (1240, 332, 1370)}.items():
        B[k] = [(a, top + dy[4], b, 432 + dy[4])]
    return B

def upper(f, side):
    """Head only: top 45% of the cat, on the side it faces (tail and legs excluded)."""
    al = f[..., 3] > 128
    ys = np.where(al.any(1))[0]; xs = np.where(al.any(0))[0]
    u = al.copy(); u[ys.min() + int((ys.max() - ys.min()) * 0.45):] = False
    mid = (xs.min() + xs.max()) // 2
    if side > 0: u[:, :mid] = False
    elif side < 0: u[:, mid:] = False
    return u

def register(ref, f, side, rng=24):
    """Shift (dx,dy) that best lays f's upper body over ref's."""
    R, F = upper(ref, side).astype(float), upper(f, side).astype(float)
    H, W = R.shape
    best = (-1, 0, 0)
    for dy in range(-10, 11):
        for dx in range(-rng, rng + 1):
            Fs = np.zeros_like(R)
            ys, yd = (slice(0, H - dy), slice(dy, H)) if dy >= 0 else (slice(-dy, H), slice(0, H + dy))
            xs, xd = (slice(0, W - dx), slice(dx, W)) if dx >= 0 else (slice(-dx, W), slice(0, W + dx))
            Fs[yd, xd] = F[ys, xs]
            s = (R * Fs).sum() / np.sqrt(R.sum() * Fs.sum() + 1e-9)
            if s > best[0]: best = (s, dx, dy)
    return best[1], best[2]

CATS = {'cat1': (0, 0, 0, 0, 0), 'cat2': (493, 487, 482, 487, 491)}
CW, CH, COLS = 128, 104, 8
CYCLES = ('idle', 'walk', 'run', 'down', 'left', 'right', 'up')
for name, dy in CATS.items():
    frames, anims = [], {}
    for k, bl in boxes(dy).items():
        raw = [cut(b) for b in bl]
        # pad all frames of this animation to one size so offsets are comparable
        h = max(r.shape[0] for r in raw); w = max(r.shape[1] for r in raw)
        raw = [np.pad(r, ((h - r.shape[0], 0), (0, w - r.shape[1]), (0, 0))) for r in raw]
        # reference: first frame, placed bottom-centre on its outline
        al = raw[0][..., 3] > 20
        ys, xs = np.where(al)
        ox, oy = (CW - (xs.min() + xs.max())) // 2, CH - 2 - ys.max()
        cells = []
        for r in raw:
            ddx, ddy = (0, 0) if r is raw[0] else register(raw[0], r, {"left": -1, "down": 0, "up": 0}.get(k, 1))
            x, y = ox + ddx, oy + ddy
            cell = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
            cell.alpha_composite(Image.fromarray(r).crop((max(0, -x), max(0, -y), r.shape[1], r.shape[0])), (max(0, x), max(0, y)))
            cells.append(np.array(cell))
        if k in CYCLES: cells = expand_cycle(cells)   # generated in-between frames: 4 -> 8, 3 -> 6
        anims[k] = list(range(len(frames), len(frames) + len(cells)))
        frames += cells
    sheet = Image.new('RGBA', (COLS * CW, ((len(frames) + COLS - 1) // COLS) * CH), (0, 0, 0, 0))
    for i, f in enumerate(frames):
        sheet.paste(Image.fromarray(f), ((i % COLS) * CW, (i // COLS) * CH))
    sheet.save(f'{sys.argv[2]}/{name}.png', optimize=True)
    json.dump(anims, open(f'{sys.argv[2]}/{name}.json', 'w'))
    print(name, json.dumps(anims))
