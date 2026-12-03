#!/usr/bin/env python3
"""Style test: one original character + one set in the hand-inked cel style, drawn fully in code.
Seth Kuberchand, the village moneylender, counting coins under a lantern at night."""
import math, os, sys
from PIL import Image, ImageDraw, ImageFont
from inkkit import (SVG, ink, fill, outline, shape, ellipse_pts, ticks, dots, dash_row, crack, masonry, grain, scroll,
                    medallion, sparkle, seed, rnd, catmull, finish, _poly, INK, FINE)

OUT = os.path.dirname(os.path.abspath(__file__))
W, H = 1080, 1920

# ---------------------------------------------------------------- locked palette (5 colours + their two tones)
COBALT, COBALT_D, COBALT_L = "#2b45a6", "#1b2a6e", "#4560bd"       # blue: night shadow
SKIN, SKIN_SH, SKIN_LT = "#e8643f", "#b8452c", "#ff9070"           # warm skin, whole cast
CREAM, CREAM_SH = "#f4e4c4", "#c9b4c6"                              # pale
GOLD, GOLD_SH = "#e7b03a", "#a8741f"                                # accent 1
RED, RED_SH = "#b8302b", "#7f1f1c"                                  # accent 2
LILAC = "#ddd0f0"                                                   # eye whites only
LIT = "#f19a82"                                                     # lantern-lit surfaces (salmon/pink)
DARK = "#2a1410"                                                    # mouth interiors

EXPR = {
    "neutral": dict(brow=0.0, eye=1.0, pupil=1.0, jaw=0.0, mouth="closed", lift=0),
    "blink":   dict(brow=0.0, eye=0.0, pupil=1.0, jaw=0.0, mouth="closed", lift=0),
    "anger":   dict(brow=-1.0, eye=0.85, pupil=0.55, jaw=0.35, mouth="snarl", lift=-4, flare=1),
    "smug":    dict(brow=0.45, eye=0.8, pupil=1.0, jaw=0.22, mouth="grin", lift=10, tilt=-6),
    "shock":   dict(brow=1.0, eye="disc", pupil=0.3, jaw=1.0, mouth="O", lift=8),
}


def jawp(p, jaw):
    """Jaw-drop warp: everything below the cheek line goes down with the jaw (chin, jowls, beard)."""
    x, y = p
    if y > 40:
        y += jaw * 62 * min(1.0, (y - 40) / 150)
    return (x, y)


def capsule(p, q, r1, r2=None, n=7):
    r2 = r2 or r1
    a = math.atan2(q[1] - p[1], q[0] - p[0])
    pts = []
    for i in range(n + 1):
        t = a + math.pi / 2 + math.pi * i / n
        pts.append((q[0] + math.cos(t - math.pi) * r2, q[1] + math.sin(t - math.pi) * r2))
    for i in range(n + 1):
        t = a + math.pi / 2 + math.pi * i / n
        pts.append((p[0] + math.cos(t) * r1, p[1] + math.sin(t) * r1))
    return pts


# ---------------------------------------------------------------- face parts
def teeth(svg, x0, x1, y, h, n, down=True, gold=None):
    tw = (x1 - x0) / n
    for i in range(n):
        seed(f"tooth{x0:.0f}{i}{down}")
        cx = x0 + tw * (i + 0.5)
        hh = h * (0.85 + 0.15 * math.sin(i / max(n - 1, 1) * math.pi))
        col = GOLD if gold == i else "#fbf3e1"
        if down:
            pts = [(cx - tw / 2 + 1, y), (cx + tw / 2 - 1, y), (cx + tw / 2 - 2, y + hh * 0.8), (cx, y + hh), (cx - tw / 2 + 2, y + hh * 0.8)]
        else:
            pts = [(cx - tw / 2 + 1, y), (cx + tw / 2 - 1, y), (cx + tw / 2 - 2, y - hh * 0.8), (cx, y - hh), (cx - tw / 2 + 2, y - hh * 0.8)]
        fill(svg, pts, col, jit=0.4)
        ink(svg, [pts[1], pts[2], pts[3]], w=1.6, n=3)
        if gold == i:
            sparkle(svg, cx + 2, y + (hh * 0.4 if down else -hh * 0.4), 9)


def eye(svg, cx, cy, e, side):
    seed(f"eye{side}")
    op, pup, disc = e["eye"], e["pupil"], e["eye"] == "disc"
    if disc:  # shock: big lilac discs, pinprick pupils
        shape(svg, ellipse_pts(cx, cy - 6, 31, 33, 14, 0.03), LILAC, w=3.6)
        svg.add(f'<circle cx="{cx:.1f}" cy="{cy - 6:.1f}" r="3.2" fill="{INK}"/>')
        ink(svg, [(cx - 22, cy + 34), (cx, cy + 40), (cx + 22, cy + 34)], w=2.0)
        return
    rx, ry = 20, 12.5
    if op <= 0.02:  # blink: lid shut, thick lash line, lashes
        fill(svg, ellipse_pts(cx, cy, rx + 2, ry + 1, 12), SKIN_SH, jit=0.3)
        ink(svg, [(cx - rx - 3, cy - 1), (cx, cy + 7), (cx + rx + 3, cy - 1)], w=4.8)
        for k in (-12, 0, 12):
            ink(svg, [(cx + k, cy + 6), (cx + k * 1.3, cy + 13)], w=2.0)
    else:
        fill(svg, ellipse_pts(cx, cy, rx, ry, 12), LILAC, jit=0.3)
        lx = cx + (3 if side == "L" else -3)
        svg.add(f'<circle cx="{lx:.1f}" cy="{cy + 2:.1f}" r="{5.5 * pup:.1f}" fill="{INK}"/>')
        svg.add(f'<circle cx="{lx - 1.5:.1f}" cy="{cy:.1f}" r="1.4" fill="#fbf3e1"/>')
        # hooded lid: skin covers the top of the eye, the thick lash line sits on its edge
        cover = 1 - op * 0.62
        ly = cy - ry + 2 * ry * cover
        fill(svg, [(cx - rx - 4, cy - ry - 6), (cx + rx + 4, cy - ry - 6), (cx + rx + 3, ly - 2), (cx, ly + 3),
                   (cx - rx - 3, ly - 2)], SKIN_SH, jit=0.3)
        ink(svg, [(cx - rx - 4, ly - 1), (cx, ly + 4), (cx + rx + 4, ly - 2)], w=5.0)
        ink(svg, [(cx - rx + 2, cy + ry - 2), (cx, cy + ry + 1), (cx + rx - 2, cy + ry - 2)], w=1.8)
    # stacked bags under the eye, crease above
    ink(svg, [(cx - 16, cy + 19), (cx, cy + 24), (cx + 16, cy + 19)], w=2.2)
    ink(svg, [(cx - 12, cy + 29), (cx, cy + 33), (cx + 12, cy + 29)], w=1.7)
    ink(svg, [(cx - 18, cy - 20), (cx, cy - 23), (cx + 18, cy - 19)], w=1.8)


def brow(svg, cx, cy, b, side):
    seed(f"brow{side}")
    sgn = -1 if side == "L" else 1          # inner end sits towards the nose
    inner = (cx - sgn * 26, cy + (-b * 12 if b > 0 else -b * 14))
    outer = (cx + sgn * 30, cy - 6 - b * 8)
    mid = ((inner[0] + outer[0]) / 2, min(inner[1], outer[1]) - 7)
    top = [inner, mid, outer]
    bot = [(outer[0], outer[1] + 9), (mid[0], mid[1] + 15), (inner[0], inner[1] + 11)]
    barbs = []
    for i in range(7):  # barbed lower edge
        t = i / 6
        x = bot[0][0] + (bot[2][0] - bot[0][0]) * t
        y = bot[0][1] + (bot[2][1] - bot[0][1]) * t + math.sin(t * math.pi) * 4
        barbs += [(x, y + (4 if i % 2 else 0))]
    fill(svg, top + barbs, INK, jit=0.6)


def moustache(svg, lift, jaw):
    seed("moustache")
    for sgn in (-1, 1):
        up = [(0, 90 - lift), (sgn * 45, 82 - lift), (sgn * 100, 86 - lift * 0.6), (sgn * 148, 70 - lift * 0.3),
              (sgn * 178, 38), (sgn * 186, 10), (sgn * 172, 2), (sgn * 166, 22)]
        low = []
        for i in range(12):  # barbed underside, coming back to the centre
            t = i / 11
            x = sgn * (160 - 160 * t)
            y = 40 + (108 - 40) * math.sin(t * math.pi / 2) - lift * 0.8 + jaw * 6
            low.append((x, y + (7 if i % 2 else 0)))
        fill(svg, up + low, INK, jit=0.8)
    ink(svg, [(-40, 96 - lift), (0, 92 - lift), (40, 96 - lift)], w=2.0, col="#4a3a30")


def mouth(svg, e):
    j, kind = e["jaw"], e["mouth"]
    if kind == "closed":
        ink(svg, [(-26, 121), (0, 125), (26, 120)], w=3.4)
        ink(svg, [(-16, 136), (0, 139), (16, 136)], w=1.8)
        return
    if kind == "grin":   # wide enough to clear the moustache; gums, one gold tooth
        top = [(-96, 102), (-50, 116), (0, 119), (50, 116), (96, 102)]
        bot = [(84, 112), (40, 150 + j * 40), (0, 158 + j * 40), (-40, 150 + j * 40), (-84, 112)]
        fill(svg, top + bot, DARK, jit=0.4)
        fill(svg, [(-78, 110), (0, 120), (78, 110), (70, 120), (0, 130), (-70, 120)], "#e46a8a", jit=0.3)   # gums
        teeth(svg, -70, 70, 121, 20, 8, True, gold=5)
        fill(svg, [(-30, 150 + j * 40), (0, 141 + j * 40), (30, 150 + j * 40), (0, 156 + j * 40)], RED, jit=0.3)
        ink(svg, top, w=3.6)
        ink(svg, bot, w=3.2)
        ink(svg, [(-104, 96), (-92, 108), (-90, 122)], w=2.2)    # cheek dimples push up
        ink(svg, [(104, 96), (92, 108), (90, 122)], w=2.2)
        return
    if kind == "O":      # shock: jaw really drops, lip rim, tongue, both rows of teeth
        cy, ry = 128 + j * 34, 34 + j * 30
        fill(svg, ellipse_pts(0, cy, 44, ry + 6, 16), SKIN_SH, jit=0.4)
        fill(svg, ellipse_pts(0, cy, 34, ry, 16), DARK, jit=0.4)
        teeth(svg, -24, 24, cy - ry + 2, 10, 5, True)
        teeth(svg, -22, 22, cy + ry - 2, 8, 5, False)
        fill(svg, [(-24, cy + ry - 12), (0, cy + 4), (24, cy + ry - 12), (0, cy + ry - 4)], RED, jit=0.3)
        outline(svg, ellipse_pts(0, cy, 44, ry + 6, 16), w=3.6)
        ink(svg, [(-20, cy + 2), (0, cy + 8), (20, cy + 2)], w=1.6, col=FINE)
        return
    if kind == "snarl":  # anger: wide clenched mouth, both rows
        top = [(-64, 112), (-30, 106), (0, 109), (30, 106), (64, 112)]
        bot = [(58, 128 + j * 40), (0, 136 + j * 40), (-58, 128 + j * 40)]
        fill(svg, top + bot, DARK, jit=0.4)
        teeth(svg, -56, 56, 111, 13, 8, True)
        teeth(svg, -52, 52, 128 + j * 40, 12, 8, False)
        ink(svg, top, w=3.8)
        ink(svg, bot, w=3.4)


def head(svg, x, y, s, name, tilt=0.0):
    e = EXPR[name]
    j = e["jaw"]
    tilt += e.get("tilt", 0)
    svg.g(f"translate({x},{y}) rotate({tilt}) scale({s})")
    # ears
    for sgn in (-1, 1):
        seed(f"ear{sgn}")
        shape(svg, ellipse_pts(sgn * 176, 30, 26, 38, 10, 0.05), SKIN, w=3.6)
        ink(svg, [(sgn * 172, 14), (sgn * 182, 32), (sgn * 172, 48)], w=2.0)
    # the big lumpy head mass, heavy jowls, pear shaped
    seed("headmass")
    mass = [(-120, -150), (-40, -172), (60, -168), (132, -128), (156, -40), (176, 48), (182, 124), (156, 196),
            (92, 240), (0, 254), (-92, 240), (-158, 196), (-182, 122), (-170, 44), (-150, -50)]
    mass = [jawp(p, j) for p in mass]
    P = catmull(mass, 6, True)
    svg.defs.append(f'<clipPath id="hc{name}"><path d="{_poly(P)}"/></clipPath>')
    svg.add(f'<path d="{_poly(P)}" fill="{SKIN}"/>')
    # shade: one darker tone, hard diagonal edge (lantern is to the viewer's left)
    svg.add(f'<g clip-path="url(#hc{name})">')
    fill(svg, [(70, -200), (260, -200), (260, 320), (-40, 320), (60, 150), (40, 40)], SKIN_SH, jit=0)
    fill(svg, [(-140, -10), (-118, -30), (-96, -6), (-116, 20)], SKIN_LT, jit=1)          # cheekbone catches light
    fill(svg, [jawp(p, j) for p in [(-70, 196), (-20, 206), (-40, 222), (-86, 214)]], SKIN_LT, jit=1)  # chin fat
    svg.add("</g>")
    outline(svg, mass, w=4.4, breaks=3)
    # age and weight as structure: second chin, jowl folds, nose-to-jowl folds, forehead wrinkles
    ink(svg, [jawp(p, j) for p in [(-96, 206), (-40, 228), (0, 232), (40, 228), (96, 206)]], w=3.0)
    ink(svg, [jawp(p, j) for p in [(-150, 150), (-140, 196), (-118, 222)]], w=2.4)
    ink(svg, [jawp(p, j) for p in [(150, 150), (140, 196), (118, 222)]], w=2.4)
    ink(svg, [(-52, 50), (-82, 96), jawp((-100, 146), j), jawp((-104, 176), j)], w=3.0)
    ink(svg, [(52, 50), (82, 96), jawp((100, 146), j), jawp((104, 176), j)], w=3.0)
    seed("stubble")
    dots(svg, -140, 150 + j * 50, 140, 230 + j * 60, 70, 1.5)
    ticks(svg, -150, -80, 150, -60, 6, ln=9, ang=5, w=1.6, spread=10)
    ticks(svg, -130, 150, -60, 200, 8, ln=5, ang=100, w=1.4)                                # pores
    # mouth, then the moustache over it
    svg.g(f"translate(0,{j * 4})")
    mouth(svg, e)
    svg.end()
    moustache(svg, e["lift"], j)
    # bulbous nose, features crowded into the middle
    seed("nose")
    fl = e.get("flare", 0)
    nose = ellipse_pts(0, 44, 40 + fl * 6, 34, 14, 0.04)
    fill(svg, nose, SKIN, jit=0.5)
    fill(svg, [(18, 30), (44, 40), (40, 66), (10, 74)], SKIN_SH, jit=0.5)
    fill(svg, ellipse_pts(-14, 32, 10, 7, 8), SKIN_LT, jit=0.3)
    ink(svg, [(-36, 30), (-46, 52), (-30, 72), (0, 78), (30, 72), (46, 52), (36, 30)], w=3.8)
    ink(svg, [(-10, -6), (-16, 16)], w=2.0)
    for sgn in (-1, 1):
        fill(svg, ellipse_pts(sgn * (17 + fl * 4), 64, 7 + fl * 3, 4.5, 8), INK, jit=0.3)
    # eyes close together, hooded; brows
    for side, cx in (("L", -50), ("R", 50)):
        eye(svg, cx, -8, e, side)
        brow(svg, cx, -48, e["brow"] * (1 if side == "R" or name != "smug" else 0.2), side)
    if name == "anger":
        ink(svg, [(-8, -40), (-4, -24)], w=2.4)
        ink(svg, [(8, -40), (4, -24)], w=2.4)
    # turban (pagdi) with gold medallions, wrapped folds, and the plume: his across-the-room silhouette
    seed("turban")
    tb = [(-196, -64), (-200, -150), (-150, -236), (-40, -282), (70, -280), (170, -230), (204, -140), (196, -60),
          (120, -88), (0, -96), (-120, -88)]
    fill(svg, tb, RED, jit=1.0)
    svg.defs.append(f'<clipPath id="tc{name}"><path d="{_poly(catmull(tb, 6, True))}"/></clipPath>')
    svg.add(f'<g clip-path="url(#tc{name})">')
    fill(svg, [(60, -320), (260, -320), (260, 0), (110, 0), (150, -150)], RED_SH, jit=0)
    for i in range(5):
        y0 = -110 - i * 34
        ink(svg, [(-210, y0 + 30), (-60, y0 - 8), (60, y0 - 16), (210, y0 - 4)], w=3.0)
        dash_row(svg, [(-200, y0 + 18), (-60, y0 - 20), (200, y0 - 16)], dash=5, gap=18, w=1.8, ang=80)
    seed("turbanmed")
    for i in range(10):
        medallion(svg, rnd(-170, 170), rnd(-250, -110), 8, GOLD, w=1.6)
    svg.add("</g>")
    outline(svg, tb, w=4.4, breaks=3)
    seed("plume")
    fill(svg, [(10, -176), (40, -250), (66, -330), (96, -390), (84, -340), (70, -280), (48, -200)], CREAM, jit=0.6)
    for i in range(8):
        t = i / 7
        x, y = 30 + 60 * t, -210 - 170 * t
        ink(svg, [(x, y), (x + 14, y - 4)], w=1.8)
    ink(svg, [(10, -176), (50, -260), (96, -390)], w=3.0)
    medallion(svg, 6, -150, 24, GOLD, w=2.6)
    shape(svg, ellipse_pts(6, -150, 9, 9, 8), RED, w=2.0)
    sparkle(svg, -6, -164, 13)
    svg.end()


def hand(svg, x, y, s, rot, lit, pose, key):
    """Padded finger joints, knuckle creases, short dark nails that stop at the tip, a gold ring."""
    sk, sh = (SKIN, SKIN_SH) if lit else (SKIN_SH, "#8f3422")
    svg.g(f"translate({x},{y}) rotate({rot}) scale({s})")
    seed(f"hand{key}")
    palm = [(-40, -30), (0, -40), (44, -30), (50, 14), (36, 46), (-30, 48), (-48, 14)]
    shape(svg, palm, sk, w=3.6)
    if pose == "pinch":   # fingers curled, thumb up holding a coin
        fingers = [(-30, 40, 75), (-10, 46, 82), (12, 46, 88), (32, 42, 95)]
    else:                 # resting flat, fingers forward
        fingers = [(-32, 44, 92), (-11, 48, 90), (11, 48, 88), (32, 44, 84)]
    for i, (fx, fy, ang) in enumerate(fingers):
        a = math.radians(ang)
        l1, l2 = (36, 28) if pose == "flat" else (32, 24)
        p0 = (fx, fy)
        p1 = (fx + math.cos(a) * l1, fy + math.sin(a) * l1)
        a2 = a + (math.radians(38) if pose == "pinch" else math.radians(10))
        p2 = (p1[0] + math.cos(a2) * l2, p1[1] + math.sin(a2) * l2)
        r = 10.0 - i * 0.7
        shape(svg, capsule(p0, p1, r, r * 0.95), sk, w=2.8, breaks=1)
        shape(svg, capsule(p1, p2, r * 0.95, r * 0.85), sk, w=2.8, breaks=1)
        nx, ny = p2[0] - math.cos(a2) * 4, p2[1] - math.sin(a2) * 4      # nail stops at the fingertip
        fill(svg, ellipse_pts(nx, ny, 4.5, 3.2, 8, 0, a2), sh, jit=0.2)
        for p in (p0, p1):                                                # crease ticks at the knuckles
            ink(svg, [(p[0] - 5, p[1] - 1), (p[0] + 5, p[1] + 1)], w=1.6)
        if i == 2:                                                        # ring
            rp = ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2)
            shape(svg, ellipse_pts(rp[0], rp[1], 12, 5, 10, 0, a + math.pi / 2), GOLD, w=2.0)
            shape(svg, ellipse_pts(rp[0], rp[1] - 3, 5, 5, 8), RED, w=1.6)
    for kx in (-28, -8, 12, 32):                                         # knuckle bumps
        ink(svg, [(kx - 7, 28), (kx, 24), (kx + 7, 28)], w=1.7)
    # thumb
    tb = [(-44, 0), (-70, -22), (-84, -50)] if pose == "pinch" else [(-44, 10), (-70, 22), (-90, 30)]
    shape(svg, capsule(tb[0], tb[1], 13, 12), sk, w=3.0, breaks=1)
    shape(svg, capsule(tb[1], tb[2], 12, 10), sk, w=3.0, breaks=1)
    fill(svg, ellipse_pts(tb[2][0] + 2, tb[2][1] + 3, 4.5, 3.5, 8), sh, jit=0.2)
    ink(svg, [(tb[1][0] - 6, tb[1][1] + 2), (tb[1][0] + 5, tb[1][1] - 3)], w=1.6)
    svg.end()


def coin(svg, x, y, r=22, key="c", glint=False):
    seed(f"coin{key}")
    shape(svg, ellipse_pts(x, y, r, r * 0.92, 12, 0.02), GOLD, w=3.0)
    fill(svg, ellipse_pts(x + r * 0.25, y + r * 0.2, r * 0.55, r * 0.5, 10), GOLD_SH, jit=0.3)
    ink(svg, ellipse_pts(x, y, r * 0.66, r * 0.6, 10), w=1.6, closed=True)
    ink(svg, [(x - 5, y - 8), (x - 5, y + 8)], w=1.8)
    ink(svg, [(x - 8, y - 4), (x + 6, y - 4)], w=1.6)
    if glint:
        sparkle(svg, x - r * 0.4, y - r * 0.45, 15)


# ---------------------------------------------------------------- the set: his shop at night
def build_set(svg):
    # SKY layer
    svg.add(f'<rect width="{W}" height="{H}" fill="{COBALT_D}"/>')
    svg.defs.append('<filter id="halo"><feGaussianBlur stdDeviation="38"/></filter>')
    svg.defs.append('<filter id="soft"><feGaussianBlur stdDeviation="22"/></filter>')
    svg.add(f'<circle cx="850" cy="230" r="150" fill="{CREAM}" opacity="0.28" filter="url(#halo)"/>')
    seed("moon")
    shape(svg, ellipse_pts(850, 230, 66, 66, 18, 0.01), CREAM, w=3.0)
    fill(svg, ellipse_pts(870, 220, 22, 16, 10), CREAM_SH, jit=0.5, op=0.55)
    seed("stars")
    for _ in range(26):
        sx, sy = rnd(20, 1060), rnd(20, 420)
        if math.dist((sx, sy), (850, 230)) > 120:
            sparkle(svg, sx, sy, rnd(3, 6), CREAM)
    # MID: stone shopfront, lit salmon on the lantern side, cobalt in shadow, split by a hard diagonal
    seed("wall")
    fill(svg, [(0, 380), (W, 380), (W, 1560), (0, 1560)], COBALT, jit=0)
    fill(svg, [(0, 380), (640, 380), (300, 1560), (0, 1560)], LIT, jit=0)
    masonry(svg, 0, 400, 150, 1500)
    masonry(svg, 930, 400, W, 1500)
    for cx, cy, a in ((60, 640, 75), (1010, 900, 100), (40, 1210, 60)):
        crack(svg, cx, cy, 90, a)
    # shop opening, interior: back wall in deep shade with one warm patch from the lantern
    fill(svg, [(150, 470), (930, 470), (930, 1340), (150, 1340)], COBALT_D, jit=0)
    fill(svg, [(150, 470), (520, 470), (330, 1340), (150, 1340)], "#c9706a", jit=0)
    seed("shelves")
    for row, sy in enumerate((640, 860)):
        fill(svg, [(560, sy), (920, sy), (920, sy + 16), (560, sy + 16)], "#5a3c2c", jit=0.5, sharp=True)
        ink(svg, [(560, sy), (740, sy - 1), (920, sy + 1)], w=2.6)
        for k in range(4):                                     # brass pots
            px = 600 + k * 85
            shape(svg, [(px - 26, sy), (px - 32, sy - 40), (px - 14, sy - 66), (px + 14, sy - 66), (px + 32, sy - 40),
                        (px + 26, sy)], GOLD_SH, w=3.0)
            ink(svg, [(px - 10, sy - 56), (px - 22, sy - 30)], w=1.8, col=FINE)
    sparkle(svg, 690, 795, 14)
    outline(svg, [(150, 470), (930, 470), (930, 1340), (150, 1340)], w=4.0, breaks=4, sharp=True)
    # carved wooden beam and posts
    seed("beam")
    shape(svg, [(110, 420), (970, 420), (970, 478), (110, 478)], "#7a4a2e", w=4.0, sharp=True)
    fill(svg, [(560, 420), (970, 420), (970, 478), (520, 478)], "#4d2c1f", jit=0)
    for i in range(14):
        scroll(svg, 150 + i * 60, 449, 13, w=2.2)
    for px in (110, 930):
        shape(svg, [(px, 470), (px + 40, 470), (px + 40, 1340), (px, 1340)], "#7a4a2e" if px < 500 else "#4d2c1f", w=3.8, sharp=True)
        grain(svg, px + 6, 500, px + 34, 1320, 26)
    # lantern on a chain, glow, glint
    seed("lantern")
    for i in range(6):
        ink(svg, ellipse_pts(250, 486 + i * 14, 4, 7, 6), w=1.8, closed=True)
    svg.add(f'<circle cx="250" cy="620" r="130" fill="#ffd27a" opacity="0.45" filter="url(#soft)"/>')
    shape(svg, [(214, 566), (286, 566), (300, 600), (286, 680), (214, 680), (200, 600)], "#ffe7a6", w=3.6, sharp=True)
    shape(svg, [(206, 552), (294, 552), (282, 572), (218, 572)], GOLD, w=3.4, sharp=True)
    shape(svg, [(212, 676), (288, 676), (298, 696), (202, 696)], GOLD, w=3.4, sharp=True)
    ink(svg, [(250, 572), (250, 676)], w=2.2)
    fill(svg, [(242, 640), (250, 606), (258, 640), (250, 652)], "#ff9a3a", jit=0.3)
    sparkle(svg, 278, 588, 20)


def build_counter(svg):
    """FOREGROUND layer: his wooden gaddi counter with the ledger and the coins."""
    seed("counter")
    shape(svg, [(60, 1330), (1020, 1330), (1020, 1380), (60, 1380)], "#a5683c", w=4.0, sharp=True)
    fill(svg, [(600, 1330), (1020, 1330), (1020, 1380), (560, 1380)], "#6b3f26", jit=0)
    shape(svg, [(80, 1380), (1000, 1380), (1000, 1600), (80, 1600)], "#7a4a2e", w=4.0, sharp=True)
    fill(svg, [(470, 1380), (1000, 1380), (1000, 1600), (360, 1600)], "#4d2c1f", jit=0)
    for px in range(80, 1000, 115):
        ink(svg, [(px, 1384), (px + 1, 1490), (px - 1, 1596)], w=2.8)
    grain(svg, 90, 1390, 990, 1590, 70)
    ink(svg, [(60, 1334), (540, 1331), (1020, 1335)], w=3.4)
    # ledger (bahi-khata): red cloth cover, tied with string
    seed("ledger")
    shape(svg, [(640, 1262), (900, 1250), (920, 1330), (630, 1338)], RED, w=3.6, sharp=True)
    shape(svg, [(650, 1244), (890, 1234), (900, 1254), (642, 1264)], CREAM, w=2.6, sharp=True)
    for i in range(4):
        ink(svg, [(662, 1250 + i * 4), (880, 1240 + i * 4)], w=1.4)
    ink(svg, [(770, 1236), (774, 1290), (760, 1336)], w=2.4, col=GOLD_SH)
    dash_row(svg, [(640, 1300), (780, 1294), (915, 1290)], dash=6, gap=10, w=1.8, ang=70)
    # coin stacks and loose coins
    for k, (cx, n) in enumerate(((330, 5), (400, 3), (470, 7))):
        for i in range(n):
            seed(f"stack{k}{i}")
            shape(svg, ellipse_pts(cx, 1326 - i * 11, 30, 10, 12), GOLD if i % 2 else GOLD_SH, w=2.6)
    sparkle(svg, 456, 1240, 18)
    coin(svg, 560, 1322, 20, "loose1")
    coin(svg, 250, 1318, 18, "loose2")
    # money pouch
    seed("pouch")
    shape(svg, [(130, 1330), (120, 1270), (150, 1236), (140, 1222), (196, 1222), (186, 1238), (220, 1272), (212, 1330)],
          GOLD_SH, w=3.6)
    ink(svg, [(142, 1240), (194, 1238)], w=2.6, col=RED)
    dots(svg, 132, 1270, 210, 1325, 18, 1.4)


def build_street(svg):
    seed("street")
    fill(svg, [(0, 1600), (W, 1600), (W, H), (0, H)], COBALT, jit=0)
    fill(svg, [(0, 1600), (420, 1600), (180, H), (0, H)], LIT, jit=0)
    ticks(svg, 0, 1620, W, H, 90, ln=8, ang=10, w=1.8, spread=20)
    for x in (120, 520, 860):
        seed(f"stone{x}")
        shape(svg, ellipse_pts(x, 1760 + rnd(-40, 60), 26, 12, 8, 0.1), CREAM_SH, w=2.4)


def build_body(svg, expr="smug"):
    """Huge pear-shaped body: cream kurta, cobalt waistcoat with gold brocade, arms as their own parts."""
    seed("torso")
    torso = [(260, 900), (400, 862), (680, 862), (820, 900), (900, 1040), (930, 1200), (920, 1340), (160, 1340),
             (150, 1200), (180, 1040)]
    shape(svg, torso, CREAM, w=4.4, breaks=3)
    fill(svg, [(560, 862), (820, 900), (930, 1200), (920, 1340), (520, 1340), (600, 1100)], CREAM_SH, jit=0)
    # waistcoat with brocade scrolls and medallions
    seed("vest")
    vest = [(330, 890), (470, 870), (540, 1010), (610, 870), (750, 890), (830, 1060), (860, 1340), (220, 1340),
            (250, 1060)]
    svg.defs.append(f'<clipPath id="vest"><path d="{_poly(catmull(vest, 6, True))}"/></clipPath>')
    fill(svg, vest, COBALT, jit=0.8)
    svg.add('<g clip-path="url(#vest)">')
    fill(svg, [(560, 860), (900, 860), (900, 1360), (520, 1360), (600, 1100)], COBALT_D, jit=0)
    seed("brocade")
    for row in range(7):
        for col in range(9):
            x, y = 220 + col * 76 + (38 if row % 2 else 0), 920 + row * 64
            if col % 2 == row % 2:
                medallion(svg, x, y, 11, GOLD, w=1.6)
            else:
                scroll(svg, x, y, 10, w=1.8, col=GOLD)
    svg.add("</g>")
    outline(svg, vest, w=4.2, breaks=3)
    for by in (1040, 1110, 1180, 1250):                       # gold buttons down the opening
        seed(f"btn{by}")
        shape(svg, ellipse_pts(540, by, 9, 9, 8), GOLD, w=2.0)
    ink(svg, [(540, 1010), (542, 1170), (538, 1340)], w=3.0)
    # belly fold over the counter
    ink(svg, [(300, 1290), (540, 1316), (800, 1290)], w=3.0)


def build_arms(svg):
    # lit arm (viewer's left): raised, holding a coin up to the lantern
    seed("armL")
    shape(svg, [(230, 930), (300, 940), (290, 1060), (250, 1160), (176, 1150), (190, 1040)], CREAM, w=4.0)
    shape(svg, [(176, 1150), (250, 1160), (300, 1040), (318, 960), (262, 940), (220, 1040)], CREAM, w=4.0)
    dash_row(svg, [(270, 960), (300, 948)], dash=6, gap=4, w=2.0)                         # cuff stitching
    hand(svg, 300, 905, 1.3, -18, True, "pinch", "L")
    coin(svg, 196, 818, 28, "held", glint=True)
    # shade arm (viewer's right): resting on the ledger
    seed("armR")
    shape(svg, [(800, 920), (880, 960), (930, 1120), (900, 1250), (820, 1262), (840, 1120)], CREAM_SH, w=4.0)


def make_frame(expr="smug"):
    svg = SVG(W, H)
    build_set(svg)
    build_street(svg)
    build_body(svg, expr)
    head(svg, 540, 700, 1.02, expr, tilt=-2)
    build_arms(svg)
    build_counter(svg)
    hand(svg, 800, 1236, 1.3, -8, False, "flat", "R")
    return svg


def caption(im, text, y=1660):
    d = ImageDraw.Draw(im)
    f = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Black.otf", 96)
    tw = d.textlength(text, font=f)
    d.text(((W - tw) / 2, y), text, font=f, fill="#ffe21a", stroke_width=9, stroke_fill="#170b08")
    return im


def expression_sheet():
    names = ["neutral", "blink", "anger", "smug", "shock"]
    svg = SVG(1080, 1500)
    svg.add(f'<rect width="1080" height="1500" fill="{CREAM}"/>')
    pos = [(200, 420), (540, 420), (880, 420), (300, 960), (780, 960)]
    for n, (x, y) in zip(names, pos):
        head(svg, x, y, 0.62, n)
    hand(svg, 300, 1330, 1.25, -10, True, "pinch", "sheetL")
    hand(svg, 700, 1310, 1.25, -6, False, "flat", "sheetR")
    im = finish(svg.render(os.path.join(OUT, "sheet_raw.png")), 3)
    d = ImageDraw.Draw(im)
    f = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf", 34)
    for n, (x, y) in zip(names, pos):
        d.text((x - d.textlength(n.upper(), font=f) / 2, y + 230 if y < 900 else y + 230), n.upper(), font=f, fill="#170b08")
    d.text((40, 30), "SETH KUBERCHAND · expressions + hands", font=f, fill="#170b08")
    d.text((180, 1440), "lit hand", font=f, fill="#170b08")
    d.text((620, 1440), "hand in shade", font=f, fill="#170b08")
    im.save(os.path.join(OUT, "seth_expressions.png"))


if __name__ == "__main__":
    which = sys.argv[1] if len(sys.argv) > 1 else "all"
    if which in ("all", "hero"):
        raw = make_frame("smug").render(os.path.join(OUT, "hero_raw.png"))
        caption(finish(raw, 1), "GOLD TEETH").save(os.path.join(OUT, "seth_hero.png"))
    if which in ("all", "sheet"):
        expression_sheet()
    print("done")
