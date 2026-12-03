"""Hand-inked cel kit: every line is a filled, variable-width polygon (never an SVG stroke).
Catmull-Rom smoothing, pressure swell, tapered ends, slight wobble, per-part fixed seeds."""
import math, random, subprocess, os, zlib
import numpy as np
from PIL import Image, ImageFilter

INK, FINE = "#170b08", "#4d140a"

# ---------------------------------------------------------------- seeding
_rng = random.Random(0)


def seed(key):
    """Reseed at the start of every body part, so a part redraws identically on every frame."""
    _rng.seed(zlib.crc32(str(key).encode()))


def rnd(a=-1.0, b=1.0):
    return _rng.uniform(a, b)


# ---------------------------------------------------------------- geometry
def catmull(pts, n=8, closed=False):
    P = list(pts)
    if len(P) < 3:
        return [tuple(p) for p in P]
    if closed:
        P = [P[-1]] + P + [P[0], P[1]]
    else:
        P = [P[0]] + P + [P[-1]]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for k in range(n):
            t = k / n
            t2, t3 = t * t, t * t * t
            out.append(tuple(0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2
                                    + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3) for j in range(2)))
    if not closed:
        out.append(tuple(P[-2]))
    return out


def _poly(pts):
    return "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + " Z"


class SVG:
    def __init__(self, w, h):
        self.w, self.h, self.el, self.defs = w, h, [], []

    def add(self, s):
        self.el.append(s)

    def g(self, transform):
        self.el.append(f'<g transform="{transform}">')

    def end(self):
        self.el.append("</g>")

    def text(self):
        d = "<defs>" + "".join(self.defs) + "</defs>" if self.defs else ""
        return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" '
                f'viewBox="0 0 {self.w} {self.h}">{d}' + "".join(self.el) + "</svg>")

    def render(self, path, scale=2):
        svgp = path.replace(".png", ".svg")
        open(svgp, "w").write(self.text())
        subprocess.run(["rsvg-convert", "-w", str(self.w * scale), "-h", str(self.h * scale), "-o", path + ".2x.png", svgp],
                       check=True)
        im = Image.open(path + ".2x.png").convert("RGBA").resize((self.w, self.h), Image.LANCZOS)
        os.remove(path + ".2x.png")
        im.save(path)
        return im


# ---------------------------------------------------------------- the ink line
def ink(svg, pts, w=4.0, col=INK, op=1.0, wob=0.7, ta=0.18, tb=0.22, n=7, closed=False):
    """Point list -> filled variable-width polygon. Swells with pressure, ends in points, wobbles a little."""
    if w < 2.4 and col == INK:
        col, op = FINE, min(op, 0.82)
    P = np.array(catmull(pts, n, closed), float)
    if closed:
        P = np.vstack([P, P[:1]])
    if len(P) < 2:
        return
    seg = np.linalg.norm(np.diff(P, axis=0), axis=1)
    L = np.concatenate([[0], np.cumsum(seg)])
    u = L / max(L[-1], 1e-6)
    tang = np.gradient(P, axis=0)
    tang /= np.linalg.norm(tang, axis=1)[:, None] + 1e-9
    nrm = np.stack([-tang[:, 1], tang[:, 0]], 1)
    ph1, ph2, f1 = rnd(0, 6.28), rnd(0, 6.28), rnd(2.0, 4.0)
    if closed:
        press = 0.85 + 0.15 * np.sin(u * math.pi * 2 * f1 + ph1)
    else:
        press = (np.clip(u / ta, 0, 1) ** 0.65) * (np.clip((1 - u) / tb, 0, 1) ** 0.65)
        press *= 0.82 + 0.18 * np.sin(u * math.pi * f1 + ph1)
    width = np.maximum(w * press, 0.25)
    wobble = wob * (np.sin(L / 23.0 + ph2) * 0.6 + np.sin(L / 9.0 + ph1) * 0.4)
    c = P + nrm * wobble[:, None]
    left = c + nrm * (width / 2)[:, None]
    right = c - nrm * (width / 2)[:, None]
    pts_out = list(map(tuple, left)) + list(map(tuple, right[::-1]))
    svg.add(f'<path d="{_poly(pts_out)}" fill="{col}" fill-opacity="{op:.2f}"/>')


def densify(pts, step=28):
    """Put points along straight edges so the smoothing keeps them straight and the corners sharp."""
    out = []
    for i in range(len(pts)):
        a, b = pts[i], pts[(i + 1) % len(pts)]
        k = max(1, int(math.dist(a, b) / step))
        out += [(a[0] + (b[0] - a[0]) * t / k, a[1] + (b[1] - a[1]) * t / k) for t in range(k)]
    return out


def fill(svg, pts, col, jit=1.2, n=6, op=1.0, sharp=None):
    """Flat fill with hand-cut edges. jit=0 shapes (light splits, panels) keep hard straight edges."""
    if sharp or (sharp is None and jit == 0):
        pts = densify(pts)
        jit = max(jit, 0.6)
    P = [(x + rnd() * jit, y + rnd() * jit) for x, y in pts]
    svg.add(f'<path d="{_poly(catmull(P, n, True))}" fill="{col}" fill-opacity="{op:.2f}"/>')


def outline(svg, pts, w=4.0, breaks=2, col=INK, sharp=False):
    """Ink a closed shape in a few overlapping tapered strokes (reads as hand-drawn)."""
    P = catmull(densify(pts) if sharp else pts, 6, True)
    N = len(P)
    for b in range(breaks):
        s = int(b * N / breaks) - 3
        e = int((b + 1) * N / breaks) + 3
        seg = [P[i % N] for i in range(s, e)]
        ink(svg, seg[::2] if len(seg) > 6 else seg, w=w * rnd(0.85, 1.1), col=col, n=3)


def shape(svg, pts, col, w=4.0, breaks=2, jit=1.0, sharp=False):
    fill(svg, pts, col, jit, sharp=sharp)
    outline(svg, pts, w, breaks, sharp=sharp)


def ellipse_pts(cx, cy, rx, ry, n=16, lump=0.0, rot=0.0):
    out = []
    for i in range(n):
        a = i / n * 2 * math.pi
        r = 1 + lump * rnd()
        x, y = rx * r * math.cos(a), ry * r * math.sin(a)
        ca, sa = math.cos(rot), math.sin(rot)
        out.append((cx + x * ca - y * sa, cy + x * sa + y * ca))
    return out


# ---------------------------------------------------------------- texture kit
def ticks(svg, x0, y0, x1, y1, count, ln=7, ang=70, w=1.8, spread=25):
    """Short ticks scattered in a box. Never long hatching."""
    for _ in range(count):
        x, y = rnd(x0, x1), rnd(y0, y1)
        a = math.radians(ang + rnd(-spread, spread))
        l = ln * rnd(0.6, 1.2)
        ink(svg, [(x, y), (x + math.cos(a) * l * .5, y + math.sin(a) * l * .5), (x + math.cos(a) * l, y + math.sin(a) * l)],
            w=w, n=2)


def dots(svg, x0, y0, x1, y1, count, r=1.4, col=FINE, op=0.7):
    for _ in range(count):
        x, y = rnd(x0, x1), rnd(y0, y1)
        rr = r * rnd(0.6, 1.2)
        svg.add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{rr:.1f}" fill="{col}" fill-opacity="{op}"/>')


def dash_row(svg, pts, dash=8, gap=6, w=2.2, ang=60):
    """Row of small dashes along a path - fur, wool, knit, brocade borders."""
    P = catmull(pts, 10)
    acc = 0
    for i in range(1, len(P)):
        acc += math.dist(P[i], P[i - 1])
        if acc > dash + gap:
            acc = 0
            x, y = P[i]
            dx, dy = P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]
            base = math.atan2(dy, dx) + math.radians(ang + rnd(-12, 12))
            ink(svg, [(x, y), (x + math.cos(base) * dash, y + math.sin(base) * dash)], w=w, n=2)


def crack(svg, x, y, ln=60, ang=80, depth=2, w=2.4):
    pts, a = [(x, y)], math.radians(ang)
    for i in range(5):
        a += math.radians(rnd(-35, 35))
        x, y = x + math.cos(a) * ln / 5, y + math.sin(a) * ln / 5
        pts.append((x, y))
        if depth and rnd() > 0.4 and i in (1, 3):
            crack(svg, x, y, ln * 0.5, math.degrees(a) + rnd(-60, 60), depth - 1, w * 0.7)
    ink(svg, pts, w=w, n=3)


def masonry(svg, x0, y0, x1, y1, course=46, brick=110, w=2.6):
    """Broken stone courses: lines that stop and restart, plus a few cracks."""
    y, row = y0, 0
    while y < y1:
        x = x0
        while x < x1:
            if rnd() > 0.25:
                e = min(x + brick * rnd(0.5, 0.9), x1)
                ink(svg, [(x, y), ((x + e) / 2, y + rnd(-1.5, 1.5)), (e, y + rnd(-2, 2))], w=w * rnd(0.7, 1.0), n=3)
            x += brick
        x = x0 + (brick / 2 if row % 2 else 0)
        while x < x1:
            if y + course < y1 and rnd() > 0.3:
                ink(svg, [(x, y + 4), (x + rnd(-2, 2), y + course - 4)], w=w * 0.8, n=2)
            x += brick
        y += course
        row += 1


def grain(svg, x0, y0, x1, y1, count=40, w=1.7):
    """Wood grain ticks (short, along the plank)."""
    for _ in range(count):
        x, y = rnd(x0, x1), rnd(y0, y1)
        l = rnd(10, 26)
        ink(svg, [(x, y), (x + rnd(-1, 1), y + l / 2), (x + rnd(-2, 2), y + l)], w=w, n=2)


def scroll(svg, cx, cy, r=12, w=2.0, col=INK):
    """Brocade scroll curl."""
    pts = [(cx + r * (1 - t / 7) * math.cos(t), cy + r * (1 - t / 7) * math.sin(t)) for t in np.linspace(0, 5.5, 12)]
    ink(svg, pts, w=w, col=col, n=3)


def medallion(svg, cx, cy, r, colf, w=2.2):
    shape(svg, ellipse_pts(cx, cy, r, r, 12, 0.04), colf, w=w)
    for i in range(8):
        a = i / 8 * 2 * math.pi
        ink(svg, [(cx + math.cos(a) * r * 0.35, cy + math.sin(a) * r * 0.35),
                  (cx + math.cos(a) * r * 0.8, cy + math.sin(a) * r * 0.8)], w=w * 0.8, n=2)


def sparkle(svg, x, y, s=16, col="#fffbe6"):
    pts = []
    for i in range(8):
        a = i / 8 * 2 * math.pi
        r = s if i % 2 == 0 else s * 0.22
        pts.append((x + math.cos(a) * r, y + math.sin(a) * r))
    svg.add(f'<path d="{_poly(pts)}" fill="{col}"/>')


# ---------------------------------------------------------------- the old-cartoon finish
def finish(im, seed_=1, t=0.0):
    """Soften ink ~1px, unsharp (r5, 60%) for a pale rim, slow mottling, chroma blur + 2px off-register,
    bloom, warm tone, lifted brown blacks, light vignette, luminance-only grain."""
    im = im.convert("RGB").filter(ImageFilter.GaussianBlur(0.7))
    im = im.filter(ImageFilter.UnsharpMask(radius=5, percent=60, threshold=0))
    a = np.asarray(im).astype(np.float32)
    h, w = a.shape[:2]
    r = np.random.default_rng(seed_)
    # slow mottling on fills (low-frequency, +-3%)
    m = r.standard_normal((h // 64 + 2, w // 64 + 2)).astype(np.float32)
    mot = np.asarray(Image.fromarray(((m * 0.5 + 0.5).clip(0, 1) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC),
                     np.float32) / 255 - 0.5
    a *= (1 + 0.06 * mot)[..., None]
    # colour channels: blur more than luma, shift 2 px off register
    ycc = np.asarray(Image.fromarray(a.clip(0, 255).astype(np.uint8)).convert("YCbCr")).astype(np.float32)
    for ch, dx in ((1, 2), (2, -2)):
        c = Image.fromarray(ycc[..., ch].clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.2))
        ycc[..., ch] = np.roll(np.asarray(c, np.float32), dx, axis=1)
    # fine grain in brightness only
    ycc[..., 0] += r.normal(0, 3.2, (h, w)).astype(np.float32)
    a = np.asarray(Image.fromarray(ycc.clip(0, 255).astype(np.uint8), "YCbCr").convert("RGB")).astype(np.float32)
    # gentle bloom
    lum = a.mean(-1)
    br = np.clip((lum - 170) / 85, 0, 1)[..., None] * a
    bl = np.asarray(Image.fromarray(br.clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(14)), np.float32)
    a = a + 0.22 * bl
    # warm tone, lifted deep-brown blacks
    a *= np.array([1.03, 1.0, 0.94], np.float32)
    lift = np.array([30, 18, 13], np.float32)
    a = lift + a * (1 - lift / 255)
    # light vignette
    yy, xx = np.mgrid[0:h, 0:w]
    d = np.sqrt(((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2)
    a *= (1 - 0.22 * np.clip(d - 0.55, 0, 1) ** 1.5)[..., None]
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))
