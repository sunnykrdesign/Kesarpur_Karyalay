#!/usr/bin/env python3
"""Cut sticker-style characters out of the model sheets into transparent PNG puppets.
Boxes are in 1024x576 preview coordinates of the 2048x1152 model sheets."""
import os, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
D = os.path.dirname(os.path.abspath(__file__)); IMG = os.path.join(D, "..", "img")
OUT = os.path.join(D, "puppets"); os.makedirs(OUT, exist_ok=True)

def cut(sheet, box, name, tol=34, erode=3, outline=False, clear=()):
    x0, y0, x1, y1 = [v * 2 for v in box]
    im = Image.open(os.path.join(IMG, sheet)).convert("RGB").crop((x0, y0, x1, y1))
    a = np.asarray(im).astype(int).copy()
    # kraft background colour = median of the crop border
    edge = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    bg = np.median(edge, axis=0)
    near = np.sqrt(((a - bg) ** 2).sum(-1)) < tol
    if outline:
        # treat everything except the off-white sticker outline as passable, so scenery outside it floods away
        r, g, b = a[..., 0], a[..., 1], a[..., 2]
        border = (r > 222) & (g > 208) & (b > 178) & ((r - b) < 70)
        border = ndimage.binary_closing(border, iterations=2)
        near = ~border
    # background = "near" pixels connected to the crop border
    lab, _ = ndimage.label(near)
    border_labels = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bgmask = np.isin(lab, list(border_labels))
    fg0 = ndimage.binary_opening(~bgmask, iterations=2)
    if outline:
        fg0 = ndimage.binary_fill_holes(fg0)
    # erode to break thin joins to props, keep the biggest blob, grow it back inside the original mask
    core = ndimage.binary_erosion(fg0, iterations=erode)
    lab, n = ndimage.label(core)
    if n:
        sizes = ndimage.sum(core, lab, range(1, n + 1))
        core = lab == (np.argmax(sizes) + 1)
    fg = ndimage.binary_dilation(core, iterations=erode + 2) & fg0
    fg = ndimage.binary_fill_holes(fg)
    for cx0, cy0, cx1, cy1 in clear:  # preview-coord boxes to wipe (props stuck to the sticker)
        fg[max(0, cy0 * 2 - y0):max(0, cy1 * 2 - y0), max(0, cx0 * 2 - x0):max(0, cx1 * 2 - x0)] = False
    alpha = Image.fromarray((fg * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1.2))
    out = im.convert("RGBA"); out.putalpha(alpha)
    out = out.crop(out.getbbox())
    out.save(os.path.join(OUT, name + ".png")); print(name, out.size)

cut("sachiv_model.png", (95, 0, 290, 576), "nikhil_full", erode=4, outline=True)
cut("sachiv_model.png", (550, 20, 740, 270), "nikhil_shocked")
cut("chhotu_model.png", (25, 0, 285, 560), "chhotu_full", erode=4, outline=True)
cut("chhotu_model.png", (325, 30, 535, 285), "chhotu_laugh")
cut("moti_model.png", (600, 100, 830, 290), "moti_sleepy")


# --- Ep 1 puppets ---
cut("bablu_model.png", (0, 60, 388, 535), "bablu_charpai", erode=4, clear=[(0, 60, 108, 320)])
cut("bablu_model.png", (415, 50, 582, 272), "bablu_sideeye")
cut("bablu_model.png", (825, 288, 1012, 528), "bablu_smug")
cut("chameli_model.png", (20, 35, 425, 462), "chameli_full", erode=4)
cut("chameli_model.png", (800, 50, 1010, 272), "chameli_bleat")
cut("moti_model.png", (88, 5, 402, 470), "moti_full", erode=4)
cut("moti_model.png", (436, 275, 604, 528), "moti_happy")
cut("sachiv_model.png", (780, 45, 1005, 272), "nikhil_facepalm")
cut("sachiv_model.png", (800, 298, 1005, 530), "nikhil_unimpressed")
