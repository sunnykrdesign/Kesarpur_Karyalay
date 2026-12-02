#!/usr/bin/env python3
"""Free 10s puppet-animation test for Kesarpur Karyalay (no ElevenLabs credits).
Code-drawn paper-cut set + character puppets cut from the model sheets + placeholder SFX."""
import math, os, random, subprocess
from PIL import Image, ImageDraw, ImageFilter, ImageFont

D = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(D, "puppets")
W, H, FPS, DUR = 1080, 1920, 30, 10.0
GROUND = 1600
FB = "/usr/share/fonts/opentype/inter/Inter-Black.otf"
FX = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
random.seed(7)


def font(path, size):
    return ImageFont.truetype(path, size)


# ---------------------------------------------------------------- paper-cut set
def paper_layer(base, shape_fn, fill, shadow=(0, 0, 0, 70), off=(6, 8), blur=6):
    """Draw a shape as a cut-paper layer with a soft drop shadow."""
    m = Image.new("L", base.size, 0)
    shape_fn(ImageDraw.Draw(m))
    sh = Image.new("RGBA", base.size, shadow)
    sh.putalpha(m.point(lambda v: v * shadow[3] // 255).filter(ImageFilter.GaussianBlur(blur)))
    base.alpha_composite(sh, off)
    layer = Image.new("RGBA", base.size, fill)
    layer.putalpha(m)
    base.alpha_composite(layer)


def build_set():
    bg = Image.new("RGBA", (W, H), (246, 222, 178, 255))
    d = ImageDraw.Draw(bg)
    for y in range(0, 1100):  # warm sky gradient
        t = y / 1100
        d.line([(0, y), (W, y)], fill=(int(250 - 10 * t), int(214 + 16 * t), int(160 + 40 * t), 255))
    paper_layer(bg, lambda d: d.ellipse((700, 170, 900, 370), 255), (255, 214, 120, 255), off=(0, 0), blur=30,
                shadow=(255, 190, 90, 160))
    # far hills (three paper layers)
    paper_layer(bg, lambda d: d.polygon([(0, 980), (180, 860), (380, 930), (600, 820), (820, 910), (1080, 840),
                                          (1080, 1300), (0, 1300)], 255), (196, 190, 140, 255))
    paper_layer(bg, lambda d: d.polygon([(0, 1060), (260, 960), (520, 1040), (760, 970), (1080, 1050),
                                          (1080, 1300), (0, 1300)], 255), (163, 163, 104, 255))
    paper_layer(bg, lambda d: d.rectangle((0, 1120, W, H), 255), (214, 186, 138, 255))  # dusty ground
    # panchayat office building
    paper_layer(bg, lambda d: d.rectangle((90, 700, 760, 1330), 255), (234, 211, 166, 255), off=(10, 12))
    paper_layer(bg, lambda d: d.rectangle((60, 650, 790, 720), 255), (178, 140, 98, 255))  # roof slab
    paper_layer(bg, lambda d: d.rectangle((150, 750, 700, 870), 255), (63, 110, 74, 255))  # sign board
    paper_layer(bg, lambda d: d.rectangle((440, 960, 640, 1330), 255), (91, 125, 177, 255))  # door
    paper_layer(bg, lambda d: d.rectangle((150, 960, 360, 1130), 255), (70, 70, 74, 255))  # window
    d = ImageDraw.Draw(bg)
    for x in range(170, 360, 34):
        d.rectangle((x, 965, x + 8, 1125), fill=(160, 150, 140, 255))
    d.rectangle((440, 1140, 640, 1150), fill=(70, 95, 140, 255))
    d.ellipse((600, 1130, 616, 1146), fill=(212, 164, 58, 255))
    f = font(FB, 40)
    for txt, y in (("PANCHAYAT KARYALAY", 764), ("KESARPUR", 812)):
        tw = d.textlength(txt, font=f)
        d.text(((150 + 700 - tw) / 2, y), txt, font=f, fill=(244, 236, 214, 255))
    # neem tree on the right
    paper_layer(bg, lambda d: d.polygon([(890, 1360), (930, 900), (970, 900), (1000, 1360)], 255), (122, 82, 50, 255))
    for cx, cy, r, col in ((950, 760, 210, (98, 124, 66)), (860, 860, 150, (112, 140, 74)),
                           (1040, 860, 150, (90, 116, 60)), (950, 640, 150, (120, 148, 80))):
        paper_layer(bg, lambda d, cx=cx, cy=cy, r=r: d.ellipse((cx - r, cy - r, cx + r, cy + r), 255), col + (255,))
    # dusty path
    paper_layer(bg, lambda d: d.polygon([(0, 1450), (1080, 1380), (1080, 1700), (0, 1760)], 255),
                (226, 200, 154, 255), off=(0, 4), blur=4)
    # paper grain
    grain = Image.effect_noise((W, H), 18).convert("L").point(lambda v: 128 + (v - 128) // 3)
    g = Image.merge("RGBA", (grain, grain, grain, Image.new("L", (W, H), 22)))
    bg.alpha_composite(g)
    return bg


def build_front():
    """Foreground grass strip that hides the puppets' feet."""
    fg = Image.new("RGBA", (W, H), (0, 0, 0, 0))

    def grass(d):
        pts = [(0, H)]
        x = 0
        while x <= W:
            pts += [(x, 1640 + random.randint(-10, 10)), (x + 14, 1590 + random.randint(-25, 5))]
            x += 28
        pts += [(W, H)]
        d.polygon(pts, 255)
    paper_layer(fg, grass, (118, 140, 70, 255), off=(0, -6), blur=8)
    paper_layer(fg, lambda d: d.rectangle((0, 1690, W, H), 255), (140, 112, 74, 255), off=(0, -4))
    return fg


# ---------------------------------------------------------------- helpers
def load(name, h):
    im = Image.open(os.path.join(P, name + ".png")).convert("RGBA")
    return im.resize((int(im.width * h / im.height), h), Image.LANCZOS)


def ease(t):
    t = max(0.0, min(1.0, t))
    return 1 - (1 - t) ** 3


def place(frame, im, cx, bottom, rot=0.0, scale=1.0, alpha=1.0):
    if scale != 1.0:
        im = im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))), Image.BILINEAR)
    if rot:
        im = im.rotate(rot, resample=Image.BICUBIC, expand=True)
    if alpha < 1.0:
        a = im.getchannel("A").point(lambda v: int(v * alpha))
        im = im.copy()
        im.putalpha(a)
    sh = Image.new("RGBA", im.size, (40, 25, 10, 90))
    sh.putalpha(im.getchannel("A").point(lambda v: v * 90 // 255).filter(ImageFilter.GaussianBlur(8)))
    x, y = int(cx - im.width / 2), int(bottom - im.height)
    comp(frame, sh, x + 10, y + 12)
    comp(frame, im, x, y)


def comp(frame, im, x, y):
    """alpha_composite that tolerates negative / off-frame positions."""
    l, t = max(0, -x), max(0, -y)
    r, b = min(im.width, W - x), min(im.height, H - y)
    if r <= l or b <= t:
        return
    frame.alpha_composite(im.crop((l, t, r, b)), (x + l, y + t))


def bubble(frame, text, x, y, tail_x, tail_y, size=56, maxw=620, pop=1.0):
    if pop <= 0:
        return
    f = font(FX, size)
    d0 = ImageDraw.Draw(frame)
    words, lines, cur = text.split(), [], ""
    for w_ in words:
        test = (cur + " " + w_).strip()
        if d0.textlength(test, font=f) > maxw and cur:
            lines.append(cur)
            cur = w_
        else:
            cur = test
    lines.append(cur)
    tw = max(d0.textlength(l, font=f) for l in lines)
    bw, bh = int(tw + 70), int(len(lines) * size * 1.25 + 50)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))

    def shape(d):
        d.rounded_rectangle((x, y, x + bw, y + bh), 40, 255)
        d.polygon([(tail_x - 30, y + bh - 2), (tail_x + 30, y + bh - 2), (tail_x, tail_y)], 255)
    paper_layer(layer, shape, (255, 250, 240, 255), off=(6, 8), blur=6)
    d = ImageDraw.Draw(layer)
    for i, l in enumerate(lines):
        d.text((x + 35, y + 25 + i * size * 1.25), l, font=f, fill=(59, 39, 22, 255))
    if pop < 1.0:  # pop-in scale around the tail point
        s = 0.6 + 0.4 * pop
        layer = layer.resize((int(W * s), int(H * s)), Image.BILINEAR)
        ox, oy = int(tail_x - tail_x * s), int(tail_y - tail_y * s)
        tmp = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        tmp.alpha_composite(layer, (max(ox, 0), max(oy, 0)))
        layer = tmp
    frame.alpha_composite(layer)


def caption(frame, text, y, size=72, color=(255, 255, 255, 255), box=(91, 30, 43, 230), alpha=1.0):
    if alpha <= 0:
        return
    f = font(FB, size)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    tw = d.textlength(text, font=f)
    x = (W - tw) / 2
    d.rounded_rectangle((x - 36, y - 22, x + tw + 36, y + size + 26), 26, fill=box)
    d.text((x, y), text, font=f, fill=color)
    if alpha < 1:
        layer.putalpha(layer.getchannel("A").point(lambda v: int(v * alpha)))
    frame.alpha_composite(layer)


# ---------------------------------------------------------------- scene
SET, FRONT = build_set(), build_front()
NIK = load("nikhil_full", 900)
CHH = load("chhotu_full", 920)
NIK_SHOCK = load("nikhil_shocked", 620)
CHH_LAUGH = load("chhotu_laugh", 640)
MOTI = load("moti_sleepy", 230)


def frame_at(t):
    fr = SET.copy()
    # Moti asleep at the door, breathing
    breathe = 1 + 0.025 * math.sin(t * 2 * math.pi * 0.6)
    place(fr, MOTI, 545, 1395, scale=breathe)
    if 3.2 < t < 6.4:
        f = font(FB, 44 + int(6 * math.sin(t * 4)))
        ImageDraw.Draw(fr).text((640, 1190 - (t - 3.2) * 30), "z z z", font=f, fill=(91, 125, 177, 220))

    # Nikhil walks in (0 - 3.2s), then stands
    k = ease(t / 3.2)
    nx = -250 + (300 + 250) * k
    walking = t < 3.2
    bob = -abs(math.sin(t * math.pi * 3.2)) * 18 if walking else 0
    rot = math.sin(t * math.pi * 3.2) * 2.2 if walking else 0
    if t >= 9.0:
        nx -= 0
    place(fr, NIK, nx, 1665 + bob, rot=rot)

    # Chhotu runs in (6.4 - 7.6s) from the right
    if t >= 6.4:
        k2 = ease((t - 6.4) / 1.2)
        cx = 1350 + (760 - 1350) * k2
        running = t < 7.6
        b2 = -abs(math.sin(t * math.pi * 5)) * 30 if running else -abs(math.sin(t * math.pi * 1.5)) * 6
        r2 = math.sin(t * math.pi * 5) * 3 if running else 0
        place(fr, CHH, cx, 1675 + b2, rot=r2)

    fr.alpha_composite(FRONT)

    # captions & bubbles
    if t < 3.0:
        caption(fr, "DIN 1 · KESARPUR", 180, alpha=ease((t - 0.3) / 0.4) * (1 if t < 2.7 else ease((3.0 - t) / 0.3)))
    if 3.4 <= t < 5.0:
        bubble(fr, "Hello? Koi hai?", 60, 380, 300, 760, pop=ease((t - 3.4) / 0.25))
    if 5.0 <= t < 6.4:  # shocked cut-in
        k3 = ease((t - 5.0) / 0.3)
        dim = Image.new("RGBA", (W, H), (30, 20, 10, int(120 * k3)))
        fr.alpha_composite(dim)
        place(fr, NIK_SHOCK, W / 2, 1300, scale=0.7 + 0.3 * k3, rot=math.sin(t * 40) * 1.5 if t < 5.4 else 0)
        caption(fr, "Network: 0", 1380, 64, box=(30, 30, 30, 220), alpha=ease((t - 5.2) / 0.2))
        caption(fr, "Bijli: 0", 1500, 64, box=(30, 30, 30, 220), alpha=ease((t - 5.5) / 0.2))
        caption(fr, "Patience: 0", 1620, 64, color=(255, 210, 63, 255), box=(30, 30, 30, 220),
                alpha=ease((t - 5.8) / 0.2))
    if 7.6 <= t < 8.6:
        bubble(fr, "Sachiv ji, chai pee lijiye!", 330, 360, 760, 780, maxw=600, pop=ease((t - 7.6) / 0.25))
    if 8.6 <= t < 9.4:  # Chhotu laugh cut-in
        k4 = ease((t - 8.6) / 0.25)
        fr.alpha_composite(Image.new("RGBA", (W, H), (30, 20, 10, int(110 * k4))))
        place(fr, CHH_LAUGH, W / 2, 1250, scale=0.7 + 0.3 * k4)
        caption(fr, "...sab ho jayega!", 1330, 70, color=(255, 210, 63, 255), box=(30, 30, 30, 220), alpha=k4)
    if t >= 9.4:  # end card
        k5 = ease((t - 9.4) / 0.3)
        fr.alpha_composite(Image.new("RGBA", (W, H), (243, 230, 207, int(235 * k5))))
        caption(fr, "KESARPUR KARYALAY", 760, 84, box=(91, 30, 43, 240), alpha=k5)
        caption(fr, "Ep 1 · Pehla Din", 900, 64, color=(59, 39, 22, 255), box=(0, 0, 0, 0), alpha=k5)
        caption(fr, "TEST · placeholder sound", 1700, 40, color=(120, 100, 80, 255), box=(0, 0, 0, 0), alpha=k5)
    return fr.convert("RGB")


def synth(path, expr, dur):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i",
                    f"aevalsrc='{expr}':s=44100:d={dur}", "-ac", "2", path], check=True)


if __name__ == "__main__":
    work = os.path.join(D, "work")
    os.makedirs(work, exist_ok=True)
    vid = os.path.join(work, "test_video.mp4")
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium",
                           "-crf", "19", "-pix_fmt", "yuv420p", vid], stdin=subprocess.PIPE)
    for i in range(int(DUR * FPS)):
        ff.stdin.write(frame_at(i / FPS).tobytes())
    ff.stdin.close()
    ff.wait()

    # placeholder sound (all synthetic, free)
    step = os.path.join(work, "step.wav"); pop = os.path.join(work, "pop.wav")
    whoosh = os.path.join(work, "whoosh.wav"); bed = os.path.join(work, "bed.wav"); ding = os.path.join(work, "ding.wav")
    synth(step, "0.35*sin(2*PI*90*t)*exp(-40*t)", 0.12)
    synth(pop, "0.4*sin(2*PI*(500+900*t)*t)*exp(-14*t)", 0.25)
    synth(whoosh, "0.25*sin(2*PI*(300-200*t)*t)*sin(PI*t/0.6)", 0.6)
    synth(ding, "0.4*(sin(2*PI*1318*t)+0.6*sin(2*PI*1975*t))*exp(-6*t)", 0.8)
    synth(bed, "0.06*(sin(2*PI*146.8*t)+0.7*sin(2*PI*220*t)+0.5*sin(2*PI*293.7*t*(1+0.003*sin(2*PI*0.3*t))))", DUR)
    cues = [(step, 0.2 + i * 0.31, 0.8) for i in range(10)] + [(pop, 3.4, 1), (whoosh, 4.95, 1)] + \
           [(step, 6.4 + i * 0.2, 0.9) for i in range(6)] + [(pop, 7.6, 1), (pop, 8.6, 1), (ding, 9.4, 0.9)]
    inputs, filt, labels = ["-i", bed], ["[0:a]volume=1[b]"], ["[b]"]
    for i, (f_, st, v) in enumerate(cues, 1):
        inputs += ["-i", f_]
        ms = int(st * 1000)
        filt.append(f"[{i}:a]volume={v},adelay={ms}|{ms}[a{i}]")
        labels.append(f"[a{i}]")
    filt.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0,alimiter=limit=0.9,atrim=0:{DUR}[out]")
    aud = os.path.join(work, "test_audio.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", ";".join(filt),
                    "-map", "[out]", "-c:a", "aac", "-b:a", "160k", aud], check=True)
    out = os.path.join(D, "Pehla_Din_TEST.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", vid, "-i", aud, "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-c:a", "copy", "-shortest", "-movflags", "+faststart", out], check=True)
    print(out)
