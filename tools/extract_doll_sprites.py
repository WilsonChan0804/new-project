# Cuts a doll sprite sheet (the 1536x1024 "Animation / Directional Walk / Other Actions /
# Costume / Expression" layout) into one clean sheet of 176x176 cells.
# Frames are found automatically, then each animation is lined up on the head so only
# the limbs move. Prints the frame index of every animation for the game.
# Usage: python3 tools/extract_doll_sprites.py <sheet.webp> <out.png>
import sys, json, numpy as np
from PIL import Image
from scipy import ndimage as nd

src = np.array(Image.open(sys.argv[1]).convert('RGB')).astype(float)
SECTIONS = {'anim': (475, 50, 912, 435), 'dir': (945, 105, 1525, 448), 'act': (360, 490, 1520, 642),
            'cost': (25, 755, 505, 940), 'emo': (540, 760, 1520, 915)}
dist = lambda c, bg: np.sqrt(((c - bg) ** 2).sum(2))

def blobs(sec, min_area):
    x0, y0, x1, y1 = SECTIONS[sec]
    c = src[y0:y1, x0:x1]
    bg = np.median(c.reshape(-1, 3), 0)
    lab, n = nd.label(nd.binary_dilation(dist(c, bg) > 70, iterations=2))
    out = []
    for i, s in enumerate(nd.find_objects(lab)):
        h, w = s[0].stop - s[0].start, s[1].stop - s[1].start
        if (lab[s] == i + 1).sum() > min_area and h > 30 and w > 30 and h < 200:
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
    region = nd.binary_fill_holes(keep)
    core = nd.binary_fill_holes(m & region)
    a = np.clip((d - 35) / 55, 0, 1)
    a = np.where(core, np.maximum(a, nd.binary_erosion(core, iterations=1) * 1.0), a)
    a = np.where(region, a, 0)
    rgb = np.clip(np.where(a[..., None] > .01, (c - (1 - a[..., None]) * bg) / np.maximum(a[..., None], .01), 0), 0, 255)
    return np.dstack([rgb, a * 255]).astype(np.uint8)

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

groups = []   # (name, [boxes], bg, section, side, keep_effects)
b, bg = blobs('anim', 2000)
rows = sorted(b, key=lambda r: r[1])
for i, name in enumerate(['idle', 'walk', 'run']):
    groups.append((name, sorted(rows[i * 4:i * 4 + 4]), bg, 'anim', 1, False))
b, bg = blobs('dir', 2000)
cols = sorted(b)
for i, (name, side) in enumerate([('down', 0), ('left', -1), ('right', 1), ('up', 0)]):
    groups.append((name, sorted(cols[i * 4:i * 4 + 4], key=lambda r: r[1]), bg, 'dir', side, False))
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
frames, anims = [], {}
height = lambda r: np.ptp(np.where((r[..., 3] > 128).any(1))[0])
cuts = {name: [cut(x, bg, sec, largest=not fx) for x in bl] for name, bl, bg, sec, side, fx in groups}
# the directional walk panel is drawn smaller than the rest: scale it to the idle frames' overall size
area = lambda r: (r[..., 3] > 128).sum()
k = np.sqrt(np.median([area(r) for r in cuts['idle']]) / np.median([area(r) for r in cuts['down']]))
print('directional frames scaled by %.2f' % k, file=sys.stderr)
rescale = lambda name, k: [np.array(Image.fromarray(r).resize((round(r.shape[1] * k), round(r.shape[0] * k)), Image.LANCZOS)) for r in cuts[name]]
for name in ('down', 'left', 'right', 'up'):
    cuts[name] = rescale(name, k)
# the actions panel is drawn bigger: "cheer" stands upright, so match its height to idle
k = np.median([height(r) for r in cuts['idle']]) / height(cuts['cheer'][0])
print('action frames scaled by %.2f' % k, file=sys.stderr)
for name in ('sit', 'happy', 'talk', 'cheer', 'sleep'):
    cuts[name] = rescale(name, k)
for name, bl, bg, sec, side, fx in groups:
    assert len(bl) in (1, 4), (name, len(bl))
    raw = cuts[name]
    h = max(r.shape[0] for r in raw); w = max(r.shape[1] for r in raw)
    raw = [np.pad(r, ((h - r.shape[0], 0), (0, w - r.shape[1]), (0, 0))) for r in raw]
    al = raw[0][..., 3] > 20
    ys, xs = np.where(al)
    ox, oy = (CW - (xs.min() + xs.max())) // 2, CH - 4 - ys.max()
    anims[name] = []
    for r in raw:
        dx, dy = (0, 0) if r is raw[0] else register(raw[0], r, side)
        anims[name].append(len(frames)); frames.append((r, ox + dx, oy + dy))
sheet = Image.new('RGBA', (COLS * CW, ((len(frames) + COLS - 1) // COLS) * CH), (0, 0, 0, 0))
for i, (f, x, y) in enumerate(frames):
    cell = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
    cell.alpha_composite(Image.fromarray(f).crop((max(0, -x), max(0, -y), f.shape[1], f.shape[0])), (max(0, x), max(0, y)))
    sheet.paste(cell, ((i % COLS) * CW, (i // COLS) * CH))
sheet.save(sys.argv[2], optimize=True)
print(json.dumps(anims))
