# Cuts a doll sprite sheet (the 1536x1024 "Animation / Directional Walk / Other Actions /
# Costume / Expression" layout) into one clean sheet of 176x176 cells, plus a .json map of
# which cells belong to which animation.
#  - frames are found automatically and each animation is lined up on the head
#  - the directional, action and costume panels are rescaled to the size of the idle frames
#  - every looping animation gets generated in-between frames (4 -> 8) for smoother motion
# Usage: python3 tools/extract_doll_sprites.py <sheet.webp> <out.png> [--layout a|b]
#   layout a: the first Brown Doll and Kappa Doll sheets; b: the redrawn Brown Doll sheet.
import sys, os, json, numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0, os.path.dirname(__file__))
from inbetween import expand_cycle

LAYOUTS = {
    'a': {'anim': (475, 50, 912, 435), 'dir': (945, 105, 1525, 448), 'act': (360, 490, 1520, 642),
          'cost': (25, 755, 505, 940), 'emo': (540, 760, 1520, 915)},
    'b': {'anim': (470, 45, 905, 410), 'dir': (935, 96, 1525, 418), 'act': (345, 462, 1520, 612),
          'cost': (25, 726, 505, 915), 'emo': (540, 735, 1520, 897)},
}
args = [a for a in sys.argv[1:] if not a.startswith('--')]
SECTIONS = LAYOUTS[sys.argv[sys.argv.index('--layout') + 1] if '--layout' in sys.argv else 'a']
args = [a for a in args if a not in LAYOUTS]
src = np.array(Image.open(args[0]).convert('RGB')).astype(float)
dist = lambda c, bg: np.sqrt(((c - bg) ** 2).sum(2))

def blobs(sec, min_area, max_h=200):
    x0, y0, x1, y1 = SECTIONS[sec]
    c = src[y0:y1, x0:x1]
    bg = np.median(c.reshape(-1, 3), 0)
    lab, n = nd.label(nd.binary_dilation(dist(c, bg) > 70, iterations=2))
    out = []
    for i, s in enumerate(nd.find_objects(lab)):
        h, w = s[0].stop - s[0].start, s[1].stop - s[1].start
        if (lab[s] == i + 1).sum() > min_area and h > 30 and 30 < w < 200 and h < max_h:   # no borders or dividers
            out.append((s[1].start + x0, s[0].start + y0, s[1].stop + x0, s[0].stop + y0))
    return out, bg

def cut(box, bg, sec, largest=True, pad=6):
    X0, Y0, X1, Y1 = SECTIONS[sec]
    x0, y0, x1, y1 = max(X0, box[0] - pad), max(Y0, box[1] - pad), min(X1, box[2] + pad), min(Y1, box[3] + pad)
    c = src[y0:y1, x0:x1]
    d = dist(c, bg)
    m = d > 60
    lab, n = nd.label(nd.binary_dilation(m, iterations=1))
    sizes = nd.sum(m, lab, range(1, n + 1))
    keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > (0.4 if largest else 0.03) * sizes.max()])
    if sec == 'dir':
        # frames in a walk column can touch: the feet of the frame above reach into the top of
        # this box. Break thin joins by shrinking the shape, drop pieces lying wholly in the top
        # strip of the box, then grow the rest back.
        er = nd.binary_erosion(m & keep, iterations=3)
        l2, n2 = nd.label(er)
        body = np.zeros_like(er)
        for i, sl in enumerate(nd.find_objects(l2)):
            if sl[0].stop > pad + 16: body |= l2 == i + 1
        keep = nd.binary_dilation(body, iterations=5) & keep
    region = nd.binary_fill_holes(keep)
    core = nd.binary_fill_holes(m & region)
    a = np.clip((d - 35) / 55, 0, 1)
    a = np.where(core, np.maximum(a, nd.binary_erosion(core, iterations=1) * 1.0), a)
    a = np.where(region, a, 0)
    rgb = np.clip(np.where(a[..., None] > .01, (c - (1 - a[..., None]) * bg) / np.maximum(a[..., None], .01), 0), 0, 255)
    out = np.dstack([rgb, a * 255]).astype(np.uint8)
    ys, xs = np.where(out[..., 3] > 8)
    return out[ys.min():ys.max() + 1, xs.min():xs.max() + 1]

def head(f, side):
    al = f[..., 3] > 128
    ys = np.where(al.any(1))[0]; xs = np.where(al.any(0))[0]
    u = al.copy(); u[ys.min() + int((ys.max() - ys.min()) * 0.45):] = False
    mid = (xs.min() + xs.max()) // 2
    if side > 0: u[:, :mid] = False
    elif side < 0: u[:, mid:] = False
    return u.astype(float)

def register(ref, f, side):
    R, F = head(ref, side), head(f, side)
    H, W = R.shape
    best = (-1, 0, 0)
    for dy in range(-12, 13):
        for dx in range(-20, 21):
            Fs = np.zeros_like(R)
            ys, yd = (slice(0, H - dy), slice(dy, H)) if dy >= 0 else (slice(-dy, H), slice(0, H + dy))
            xs, xd = (slice(0, W - dx), slice(dx, W)) if dx >= 0 else (slice(-dx, W), slice(0, W + dx))
            Fs[yd, xd] = F[ys, xs]
            s = (R * Fs).sum() / np.sqrt(R.sum() * Fs.sum() + 1e-9)
            if s > best[0]: best = (s, dx, dy)
    return best[1], best[2]

def dir_boxes():
    """4 columns x 4 rows. Frames in a column may touch each other, so the rows are taken
    from a column whose 4 frames are separate, and applied to every column."""
    allb, bg = blobs('dir', 1500, max_h=400)
    allb.sort(key=lambda b: (b[0] + b[2]) / 2)
    cols, cur = [], [allb[0]]
    for b in allb[1:]:
        if (b[0] + b[2]) / 2 - (cur[-1][0] + cur[-1][2]) / 2 > 40: cols.append(cur); cur = [b]
        else: cur.append(b)
    cols.append(cur)
    assert len(cols) == 4, f'expected 4 walk columns, found {len(cols)}'
    ref = next(sorted(c, key=lambda b: b[1]) for c in cols if len(c) == 4 and all(b[3] - b[1] < 200 for b in c))
    tops = [b[1] for b in ref]
    bands = [(tops[i] - 2, tops[i + 1] - 1 if i < 3 else SECTIONS['dir'][3]) for i in range(4)]
    return [[(min(b[0] for b in c), y0, max(b[2] for b in c), y1) for y0, y1 in bands] for c in cols], bg

groups = []   # (name, [boxes], bg, section, side, keep_effects)
b, bg = blobs('anim', 2000)
rows = sorted(b, key=lambda r: r[1])
for i, name in enumerate(['idle', 'walk', 'run']):
    groups.append((name, sorted(rows[i * 4:i * 4 + 4]), bg, 'anim', 1, False))
cols, bg = dir_boxes()
for col, (name, side) in zip(cols, [('down', 0), ('left', -1), ('right', 1), ('up', 0)]):
    groups.append((name, col, bg, 'dir', side, False))
b, bg = blobs('act', 5000)
for name, box in zip(['sit', 'happy', 'talk', 'cheer', 'sleep'], sorted(b)):
    groups.append((name, [box], bg, 'act', 1, False))
b, bg = blobs('cost', 8000)
for name, box in zip(['standard', 'party', 'scarf'], sorted(b)):
    groups.append((name, [box], bg, 'cost', 0, True))
b, bg = blobs('emo', 8000)
for name, box in zip(['normal', 'e_happy', 'surprised', 'wink', 'sad', 'love', 'sleepy'], sorted(b)):
    groups.append((name, [box], bg, 'emo', 0, True))

CW, CH, COLS = 176, 176, 8
CYCLES = ('idle', 'walk', 'run', 'down', 'left', 'right', 'up')
height = lambda r: np.ptp(np.where((r[..., 3] > 128).any(1))[0])
area = lambda r: (r[..., 3] > 128).sum()
cuts = {name: [cut(x, bg, sec, largest=not fx) for x in bl] for name, bl, bg, sec, side, fx in groups}
rescale = lambda name, k: [np.array(Image.fromarray(r).resize((round(r.shape[1] * k), round(r.shape[0] * k)), Image.LANCZOS)) for r in cuts[name]]
idle_h = np.median([height(r) for r in cuts['idle']])
# directional walk panel: match the idle frames' overall size
k = np.sqrt(np.median([area(r) for r in cuts['idle']]) / np.median([area(r) for r in cuts['down']]))
for name in ('down', 'left', 'right', 'up'): cuts[name] = rescale(name, k)
# actions panel: "cheer" stands upright, so match its height to idle
k2 = idle_h / height(cuts['cheer'][0])
for name in ('sit', 'happy', 'talk', 'cheer', 'sleep'): cuts[name] = rescale(name, k2)
# costume panel: "standard" is the plain standing doll
k3 = idle_h / height(cuts['standard'][0])
for name in ('standard', 'party', 'scarf'): cuts[name] = rescale(name, k3)
print('scaled: walk directions %.2f, actions %.2f, costumes %.2f' % (k, k2, k3), file=sys.stderr)

def to_cell(f, x, y):
    cell = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
    cell.alpha_composite(Image.fromarray(f).crop((max(0, -x), max(0, -y), f.shape[1], f.shape[0])), (max(0, x), max(0, y)))
    return np.array(cell)

frames, anims = [], {}
for name, bl, bg, sec, side, fx in groups:
    raw = cuts[name]
    h = max(r.shape[0] for r in raw); w = max(r.shape[1] for r in raw)
    raw = [np.pad(r, ((h - r.shape[0], 0), (0, w - r.shape[1]), (0, 0))) for r in raw]
    al = raw[0][..., 3] > 20
    ys, xs = np.where(al)
    ox, oy = (CW - (xs.min() + xs.max())) // 2, CH - 4 - ys.max()
    cells = []
    for r in raw:
        dx, dy = (0, 0) if r is raw[0] else register(raw[0], r, side)
        cells.append(to_cell(r, ox + dx, oy + dy))
    if name in CYCLES: cells = expand_cycle(cells)
    anims[name] = list(range(len(frames), len(frames) + len(cells)))
    frames += cells
sheet = Image.new('RGBA', (COLS * CW, ((len(frames) + COLS - 1) // COLS) * CH), (0, 0, 0, 0))
for i, f in enumerate(frames):
    sheet.paste(Image.fromarray(f), ((i % COLS) * CW, (i // COLS) * CH))
sheet.save(args[1], optimize=True)
json.dump(anims, open(os.path.splitext(args[1])[0] + '.json', 'w'))
print(json.dumps(anims))
