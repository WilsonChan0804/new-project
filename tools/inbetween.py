# Makes in-between animation frames by optical flow: both neighbouring frames are
# warped halfway toward each other and blended, so limbs move instead of cross-fading.
import numpy as np, cv2

def _gray(f):
    a = f[..., 3:4] / 255.0
    rgb = f[..., :3] * a + 128 * (1 - a)
    return cv2.cvtColor(rgb.astype(np.uint8), cv2.COLOR_RGB2GRAY)

def _flow(a, b):
    return cv2.calcOpticalFlowFarneback(_gray(a), _gray(b), None, 0.5, 4, 9, 5, 5, 1.1, 0)

def _warp(f, flow, t):
    h, w = flow.shape[:2]
    gx, gy = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    pm = f.astype(np.float32).copy(); pm[..., :3] *= pm[..., 3:4] / 255.0   # premultiply for clean edges
    return cv2.remap(pm, gx + flow[..., 0] * t, gy + flow[..., 1] * t, cv2.INTER_LINEAR, borderValue=0)

def tween(a, b, t=0.5):
    """Frame at fraction t between RGBA uint8 frames a and b (same size)."""
    fab, fba = _flow(a, b), _flow(b, a)
    wa = _warp(a, fba, t)        # pixels of the in-between, fetched from a
    wb = _warp(b, fab, 1 - t)    # ... and from b
    m = wa * (1 - t) + wb * t
    al = m[..., 3:4]
    rgb = np.where(al > 1, m[..., :3] * 255.0 / np.maximum(al, 1), 0)
    return np.clip(np.dstack([rgb, al]), 0, 255).astype(np.uint8)

def expand_cycle(frames):
    """[f0,f1,f2,f3] -> [f0,t01,f1,t12,f2,t23,f3,t30]: twice the frames, looping."""
    out = []
    for i, f in enumerate(frames):
        out += [f, tween(f, frames[(i + 1) % len(frames)])]
    return out
