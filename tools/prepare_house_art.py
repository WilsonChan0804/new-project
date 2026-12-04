# Turns the concept art into game backgrounds:
#  - house.jpg: the floor plan with the painted-in menus and the painted-in cat removed
#  - card-<room>.jpg: the cat-height room paintings, shown when a room is entered first
# Usage: python3 tools/prepare_house_art.py <art-source dir> <out dir>
import sys, numpy as np, cv2
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
im = np.array(Image.open(f'{src}/house-map-concept.webp').convert('RGB'))

def feather(x0, y0, x1, y1, r=6):
    m = np.zeros(im.shape[:2], np.float32); m[y0:y1, x0:x1] = 1
    return cv2.GaussianBlur(m, (0, 0), r)[..., None]

def patch(x0, y0, x1, y1, dy):
    """Cover a rectangle with the floor dy pixels above it (floor planks repeat every 20px)."""
    global im
    shifted = np.roll(im, dy, axis=0)         # row y now holds row y-dy
    m = feather(x0, y0, x1, y1)
    im = (im * (1 - m) + shifted * m).astype(np.uint8)

# the painted cat, its "!" bubble and paw prints in the hallway
patch(842, 322, 892, 376, 80)
patch(810, 366, 872, 478, 140)
patch(838, 474, 892, 542, 220)

# painted menus (title, quest, to-do, minimap, status, buttons): repaint as dark forest
hud = [(0, 0, 335, 152), (8, 154, 272, 264), (8, 262, 250, 418), (6, 700, 210, 915),
       (1128, 0, 1400, 80), (1400, 0, 1672, 140), (1466, 640, 1672, 915)]
mask = np.zeros(im.shape[:2], np.uint8)
for x0, y0, x1, y1 in hud: mask[y0:y1, x0:x1] = 255
filled = cv2.inpaint(im, mask, 9, cv2.INPAINT_TELEA)
# give the filled areas leafy texture borrowed from real forest in the picture
forest = im[170:620, 1460:1672]                      # trees on the right edge of the picture
row = np.concatenate([forest, forest[:, ::-1]], 1)    # mirrored copies, so the seams match
block = np.concatenate([row, row[::-1]], 0)
tile = np.tile(block, (im.shape[0] // block.shape[0] + 1, im.shape[1] // block.shape[1] + 1, 1))[:im.shape[0], :im.shape[1]]
soft = cv2.GaussianBlur(mask.astype(np.float32) / 255, (0, 0), 6)[..., None]
leafy = (filled * .3 + tile * .7).astype(np.uint8)
im = (im * (1 - soft) + leafy * soft).astype(np.uint8)
Image.fromarray(im).save(f'{out}/house.jpg', quality=88, optimize=True)

# room paintings (labels are part of the art)
scenes = Image.open(f'{src}/room-scenes-concept.webp').convert('RGB')
cards = {'living': (530, 74, 1672, 632), 'kitchen': (0, 478, 524, 688), 'study': (0, 690, 524, 941),
         'hallway': (527, 636, 862, 941), 'bathroom': (865, 636, 1234, 941), 'master': (1237, 636, 1672, 941)}
for name, box in cards.items():
    c = scenes.crop(box)
    c.thumbnail((900, 520), Image.LANCZOS)
    c.save(f'{out}/card-{name}.jpg', quality=85, optimize=True)
print('done')
