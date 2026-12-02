#!/usr/bin/env python3
"""Kesarpur Karyalay - Ep 1 "Pehla Din" (~72s, 9:16).
Puppets cut from the character sheets + code-drawn paper-cut sets.
ElevenLabs only for voices, music bed and animal SFX (assets/); everything else is synthesised here."""
import math, os, random, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

D = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(D))
import render_test as rt  # noqa: E402  (shared helpers: paper_layer, place, comp, bubble, caption, build_set, build_front)
from render_test import W, H, FPS, paper_layer, place, comp, bubble, caption, ease, load, font, FB, FX

A = os.path.join(D, "assets")
WORK = os.path.join(os.path.dirname(D), "work", "ep1")
os.makedirs(WORK, exist_ok=True)
DUR = 72.0
random.seed(11)

# ---------------------------------------------------------------- dialogue cues (start time, wav)
LINES = {
    "n1": 0.6, "n2": 8.0, "n3": 16.8, "b1": 21.2, "n4": 23.9, "b2": 25.1,
    "n5": 34.5, "b3": 37.9, "c1": 41.4, "c2": 49.6, "n6": 55.2, "b4": 60.4, "c3": 64.6,
}
FILES = {"n1": "n1_vo", "n2": "n2_hello", "n3": "n3_chaabi", "n4": "n4_kahan", "n5": "n5_letter",
         "n6": "n6_mahine", "b1": "b1_surakshit", "b2": "b2_chameli", "b3": "b3_tha", "b4": "b4_sab",
         "c1": "c1_chai", "c2": "c2_sunti", "c3": "c3_end"}
TEXT = {
    "n1": "Engineering ki, MBA ki taiyaari ki... aur pahunch gaye Kesarpur.",
    "n2": "Hello? Koi hai?",
    "n3": "Suniye... office ki chaabi kiske paas hai?",
    "b1": "Chaabi surakshit hai.",
    "n4": "Kahaan?",
    "b2": "Chameli ke gale mein.",
    "n5": "Wo... mera joining letter hai.",
    "b3": "Tha.",
    "c1": "Sachiv ji! Aa gaye aap! Chai pee lijiye pehle.",
    "c2": "Chameli sirf humari sunti hai.",
    "n6": "Main yahan sirf kuch mahine ke liye hoon.",
    "b4": "Sab yahi bolte hain, Sachiv ji.",
    "c3": "Chai pee lijiye... sab ho jayega!",
}


def wav_env(path):
    """Per-frame loudness envelope (0..1) of a voice line, for the 'talking' bob."""
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", "8000", "-f", "s16le", "-"],
                         capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.int16).astype(float) / 32768
    hop = 8000 // FPS
    n = len(a) // hop
    rms = np.array([np.sqrt((a[i * hop:(i + 1) * hop] ** 2).mean()) for i in range(n)])
    return rms / (rms.max() + 1e-9), len(a) / 8000


TRIM = ("silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
        "silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.02")
for f in FILES.values():  # trim the lead-in silence the direction tags leave, once
    w = os.path.join(WORK, f + ".wav")
    if not os.path.exists(w):
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(A, f + ".mp3"), "-af", TRIM,
                        "-ar", "44100", "-ac", "2", w], check=True)

ENV, LEN = {}, {}
for k, f in FILES.items():
    ENV[k], LEN[k] = wav_env(os.path.join(WORK, f + ".wav"))


def talk(t, *keys):
    """Loudness 0..1 if any of the given lines is playing at time t."""
    for k in keys:
        dt = t - LINES[k]
        if 0 <= dt < LEN[k]:
            i = min(int(dt * FPS), len(ENV[k]) - 1)
            return float(ENV[k][i])
    return 0.0


def said(t, k, pad=0.5):
    """0..1 pop-in progress while line k is on screen (from its start to end + pad)."""
    s = LINES[k]
    if s - 0.05 <= t < s + LEN[k] + pad:
        return ease((t - s + 0.05) / 0.25)
    return 0.0


def speaker(fr, im, cx, bottom, t, keys, rot=0.0, scale=1.0, alpha=1.0):
    a = talk(t, *keys) if keys else 0.0
    place(fr, im, cx, bottom - 8 * a, rot=rot + 1.2 * a * math.sin(t * 25), scale=scale * (1 + 0.018 * a), alpha=alpha)


def sub(fr, text, y=1440, size=46, alpha=1.0):
    """Subtitle block (for voice-over)."""
    if alpha <= 0:
        return
    f = font(FX, size)
    d0 = ImageDraw.Draw(fr)
    words, lines, cur = text.split(), [], ""
    for w_ in words:
        test = (cur + " " + w_).strip()
        if d0.textlength(test, font=f) > 900 and cur:
            lines.append(cur); cur = w_
        else:
            cur = test
    lines.append(cur)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    lh = size * 1.3
    tw = max(d.textlength(l, font=f) for l in lines)
    d.rounded_rectangle(((W - tw) / 2 - 30, y - 20, (W + tw) / 2 + 30, y + len(lines) * lh + 18), 22, fill=(30, 22, 14, 200))
    for i, l in enumerate(lines):
        d.text(((W - d.textlength(l, font=f)) / 2, y + i * lh), l, font=f, fill=(255, 246, 228, 255))
    if alpha < 1:
        layer.putalpha(layer.getchannel("A").point(lambda v: int(v * alpha)))
    fr.alpha_composite(layer)


def grain(bg, amt=22):
    g = Image.effect_noise((W, H), 18).convert("L").point(lambda v: 128 + (v - 128) // 3)
    bg.alpha_composite(Image.merge("RGBA", (g, g, g, Image.new("L", (W, H), amt))))
    return bg


def sky(bg, top=(250, 214, 160), bot=(240, 230, 200), h=1100):
    d = ImageDraw.Draw(bg)
    for y in range(h):
        t = y / h
        d.line([(0, y), (W, y)], fill=tuple(int(top[i] + (bot[i] - top[i]) * t) for i in range(3)) + (255,))


def neem(bg, x, y_base, s=1.0):
    paper_layer(bg, lambda d: d.polygon([(x - 45 * s, y_base), (x - 25 * s, y_base - 520 * s),
                                         (x + 25 * s, y_base - 520 * s), (x + 50 * s, y_base)], 255), (122, 82, 50, 255))
    for dx, dy, r, col in ((0, -640, 230, (98, 124, 66)), (-170, -540, 170, (112, 140, 74)),
                           (170, -540, 170, (90, 116, 60)), (0, -800, 170, (120, 148, 80))):
        cx, cy, r = x + dx * s, y_base + dy * s, r * s
        paper_layer(bg, lambda d, cx=cx, cy=cy, r=r: d.ellipse((cx - r, cy - r, cx + r, cy + r), 255), col + (255,))


# ---------------------------------------------------------------- sets
def set_road():
    bg = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    sky(bg)
    paper_layer(bg, lambda d: d.ellipse((120, 220, 300, 400), 255), (255, 214, 120, 255), off=(0, 0), blur=30,
                shadow=(255, 190, 90, 160))
    paper_layer(bg, lambda d: d.polygon([(0, 1000), (240, 900), (520, 960), (800, 880), (1080, 950), (1080, 1200),
                                         (0, 1200)], 255), (196, 190, 140, 255))
    # fields in stripes
    for i, col in enumerate([(176, 170, 96), (200, 180, 100), (150, 160, 86), (210, 190, 120), (160, 168, 92)]):
        y0 = 1060 + i * 120
        paper_layer(bg, lambda d, y0=y0: d.rectangle((0, y0, W, y0 + 140), 255), col + (255,), off=(0, 5), blur=4)
    # dirt road to the horizon
    paper_layer(bg, lambda d: d.polygon([(470, 1060), (610, 1060), (1080, 1700), (1080, H), (0, H), (0, 1760)], 255),
                (226, 200, 154, 255), off=(0, 4), blur=4)
    # electric poles + wires
    d = ImageDraw.Draw(bg)
    for x, top, bot in ((860, 700, 1340), (700, 930, 1100)):
        paper_layer(bg, lambda d, x=x, top=top, bot=bot: d.rectangle((x - 9, top, x + 9, bot), 255), (110, 92, 72, 255))
        paper_layer(bg, lambda d, x=x, top=top: d.rectangle((x - 60, top + 20, x + 60, top + 34), 255), (110, 92, 72, 255))
    d = ImageDraw.Draw(bg)
    for oy in (0, 30):
        d.line([(1080, 690 + oy), (860, 727 + oy), (700, 958 + oy)], fill=(60, 50, 40, 255), width=3)
        d.line([(860, 727 + oy), (0, 640 + oy)], fill=(60, 50, 40, 255), width=3)
    # milestone
    paper_layer(bg, lambda d: d.rounded_rectangle((780, 1330, 960, 1560), 60, 255), (248, 244, 232, 255))
    paper_layer(bg, lambda d: d.pieslice((780, 1330, 960, 1450), 180, 360, 255), (232, 120, 40, 255))
    d = ImageDraw.Draw(bg)
    f = font(FB, 30)
    for txt, y in (("KESARPUR", 1440), ("0 km", 1488)):
        d.text((870 - d.textlength(txt, font=f) / 2, y), txt, font=f, fill=(59, 39, 22, 255))
    neem(bg, 120, 1250, 0.7)
    return grain(bg)


def set_front(locked=True, open_=False):
    bg = rt.build_set()
    d = ImageDraw.Draw(bg)
    if locked:  # big padlock on the door
        paper_layer(bg, lambda d: d.rounded_rectangle((585, 1150, 640, 1205), 8, 255), (200, 160, 60, 255))
        d = ImageDraw.Draw(bg)
        d.arc((592, 1118, 633, 1165), 180, 360, fill=(120, 110, 100, 255), width=8)
    if open_:
        d.rectangle((440, 960, 640, 1330), fill=(48, 38, 30, 255))
        paper_layer(bg, lambda d: d.polygon([(440, 960), (480, 975), (480, 1318), (440, 1330)], 255), (91, 125, 177, 255))
    return bg


def set_neem():
    bg = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    sky(bg, (248, 220, 170), (238, 232, 205))
    paper_layer(bg, lambda d: d.polygon([(0, 1040), (300, 950), (600, 1010), (900, 930), (1080, 980), (1080, 1300),
                                         (0, 1300)], 255), (180, 180, 120, 255))
    # tiny far office
    paper_layer(bg, lambda d: d.rectangle((820, 1000, 1000, 1130), 255), (234, 211, 166, 255))
    paper_layer(bg, lambda d: d.rectangle((830, 1015, 990, 1045), 255), (63, 110, 74, 255))
    paper_layer(bg, lambda d: d.rectangle((0, 1130, W, H), 255), (214, 186, 138, 255))
    # big neem on the left, canopy over the top
    paper_layer(bg, lambda d: d.polygon([(10, 1640), (60, 600), (170, 600), (230, 1640)], 255), (122, 82, 50, 255))
    for cx, cy, r, col in ((150, 420, 360, (98, 124, 66)), (520, 300, 300, (112, 140, 74)), (-60, 700, 260, (90, 116, 60)),
                           (820, 220, 260, (120, 148, 80)), (380, 560, 220, (104, 132, 70))):
        paper_layer(bg, lambda d, cx=cx, cy=cy, r=r: d.ellipse((cx - r, cy - r, cx + r, cy + r), 255), col + (255,))
    # dappled shade on the ground
    paper_layer(bg, lambda d: d.ellipse((60, 1500, 760, 1700), 255), (196, 168, 122, 255), shadow=(0, 0, 0, 0))
    return grain(bg)


def set_window():
    bg = Image.new("RGBA", (W, H), (234, 211, 166, 255))
    d = ImageDraw.Draw(bg)
    for y in range(0, H, 90):  # brick-ish plaster lines
        d.line([(0, y), (W, y)], fill=(222, 196, 150, 255), width=3)
    paper_layer(bg, lambda d: d.rectangle((120, 300, 960, 1150), 255), (178, 140, 98, 255), off=(12, 14))
    paper_layer(bg, lambda d: d.rectangle((160, 340, 920, 1110), 255), (60, 58, 62, 255))
    d = ImageDraw.Draw(bg)
    # inside: shelf of files in the dark
    for i, col in enumerate([(160, 60, 50), (70, 100, 140), (90, 120, 70), (170, 140, 60), (120, 70, 90)]):
        d.rectangle((220 + i * 70, 420, 270 + i * 70, 600), fill=col + (255,))
    d.rectangle((200, 600, 600, 620), fill=(110, 92, 72, 255))
    for x in range(200, 900, 90):
        paper_layer(bg, lambda d, x=x: d.rectangle((x, 340, x + 16, 1110), 255), (150, 140, 128, 255), off=(4, 0), blur=3)
    paper_layer(bg, lambda d: d.rectangle((100, 1150, 980, 1200), 255), (196, 170, 130, 255))  # sill
    paper_layer(bg, lambda d: d.rectangle((0, 1500, W, H), 255), (214, 186, 138, 255))
    return grain(bg)


WINDOW_BARS = None


def window_bars():
    fg = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    for x in range(200, 900, 90):
        paper_layer(fg, lambda d, x=x: d.rectangle((x, 340, x + 16, 1110), 255), (150, 140, 128, 255), off=(4, 0), blur=3)
    return fg


def set_lane():
    bg = Image.new("RGBA", (W, H), (0, 0, 0, 255))
    sky(bg, (250, 222, 170), (245, 236, 210), 900)
    # houses on both sides
    paper_layer(bg, lambda d: d.polygon([(0, 300), (360, 620), (360, 1380), (0, 1560)], 255), (196, 120, 80, 255))
    paper_layer(bg, lambda d: d.polygon([(1080, 360), (720, 640), (720, 1380), (1080, 1560)], 255), (120, 150, 190, 255))
    paper_layer(bg, lambda d: d.rectangle((360, 760, 720, 1380), 255), (226, 196, 150, 255))  # far wall
    paper_layer(bg, lambda d: d.rectangle((470, 1000, 610, 1380), 255), (110, 80, 56, 255))  # far door
    paper_layer(bg, lambda d: d.polygon([(80, 820), (220, 860), (220, 1180), (80, 1200)], 255), (70, 60, 56, 255))  # window L
    paper_layer(bg, lambda d: d.polygon([(860, 860), (1000, 820), (1000, 1200), (860, 1180)], 255), (70, 60, 56, 255))
    paper_layer(bg, lambda d: d.polygon([(0, 1560), (360, 1380), (720, 1380), (1080, 1560), (1080, H), (0, H)], 255),
                (220, 192, 146, 255))
    # hand pump
    paper_layer(bg, lambda d: d.rectangle((300, 1260, 330, 1450), 255), (60, 90, 70, 255))
    paper_layer(bg, lambda d: d.polygon([(330, 1270), (420, 1240), (424, 1252), (330, 1290)], 255), (60, 90, 70, 255))
    # rangoli-ish marigold string over the lane
    d = ImageDraw.Draw(bg)
    for i in range(24):
        x = 120 + i * 36
        y = 560 + 70 * math.sin(i / 23 * math.pi)
        d.ellipse((x - 11, y - 11, x + 11, y + 11), fill=(240, 150, 40, 255) if i % 2 else (230, 90, 50, 255))
    return grain(bg)


def set_inside():
    bg = Image.new("RGBA", (W, H), (236, 226, 196, 255))
    d = ImageDraw.Draw(bg)
    d.rectangle((0, 1000, W, 1560), fill=(150, 190, 178, 255))  # limewash dado
    d.rectangle((0, 990, W, 1004), fill=(120, 150, 140, 255))
    # shelves with dusty files
    paper_layer(bg, lambda d: d.rectangle((60, 520, 440, 1400), 255), (130, 110, 90, 255), off=(10, 10))
    d = ImageDraw.Draw(bg)
    cols = [(160, 60, 50), (70, 100, 140), (90, 120, 70), (170, 140, 60), (120, 70, 90), (200, 190, 170)]
    for r in range(4):
        y = 560 + r * 210
        d.rectangle((60, y + 170, 440, y + 186), fill=(100, 84, 66, 255))
        x = 80
        while x < 420:
            w = random.randint(26, 48)
            hgt = random.randint(110, 165)
            d.rectangle((x, y + 170 - hgt, x + w, y + 170), fill=random.choice(cols) + (255,))
            x += w + 4
    # cobweb
    d.line([(0, 0), (160, 120)], fill=(250, 250, 250, 180), width=2)
    d.line([(0, 60), (160, 120), (80, 0)], fill=(250, 250, 250, 160), width=2)
    # notice board / calendar
    paper_layer(bg, lambda d: d.rectangle((520, 600, 700, 800), 255), (240, 236, 220, 255))
    d = ImageDraw.Draw(bg)
    d.text((540, 620), "2019", font=font(FB, 40), fill=(180, 40, 40, 255))
    for i in range(5):
        d.line([(540, 690 + i * 20), (680, 690 + i * 20)], fill=(150, 140, 130, 255), width=3)
    # doorway on the right, daylight
    paper_layer(bg, lambda d: d.rectangle((760, 620, 1040, 1560), 255), (255, 236, 190, 255), off=(-8, 6))
    # ceiling fan (dead)
    d = ImageDraw.Draw(bg)
    d.line([(540, 0), (540, 120)], fill=(80, 70, 60, 255), width=8)
    d.ellipse((510, 110, 570, 150), fill=(80, 70, 60, 255))
    d.polygon([(540, 130), (300, 150), (300, 170), (540, 140)], fill=(110, 100, 90, 255))
    d.polygon([(540, 130), (780, 110), (780, 130), (540, 140)], fill=(110, 100, 90, 255))
    # table
    paper_layer(bg, lambda d: d.rectangle((140, 1380, 720, 1430), 255), (140, 96, 60, 255))
    paper_layer(bg, lambda d: d.rectangle((170, 1430, 200, 1640), 255), (120, 82, 50, 255))
    paper_layer(bg, lambda d: d.rectangle((660, 1430, 690, 1640), 255), (120, 82, 50, 255))
    paper_layer(bg, lambda d: d.rectangle((260, 1340, 420, 1380), 255), (200, 180, 140, 255))  # file pile
    paper_layer(bg, lambda d: d.rectangle((0, 1560, W, H), 255), (176, 150, 116, 255))
    return grain(bg)


def set_plain(col=(243, 230, 207)):
    bg = Image.new("RGBA", (W, H), col + (255,))
    d = ImageDraw.Draw(bg)
    for i in range(14):  # sunburst for close-ups
        a0 = i * 2 * math.pi / 14
        d.polygon([(W / 2, H / 2), (W / 2 + 2000 * math.cos(a0), H / 2 + 2000 * math.sin(a0)),
                   (W / 2 + 2000 * math.cos(a0 + 0.22), H / 2 + 2000 * math.sin(a0 + 0.22))],
                  fill=tuple(max(0, c - 14) for c in col) + (255,))
    return grain(bg)


print("building sets...")
S = {"road": set_road(), "front": set_front(), "front_open": set_front(locked=False, open_=True),
     "front_unlocked": set_front(locked=False), "neem": set_neem(), "window": set_window(),
     "lane": set_lane(), "inside": set_inside(), "burst": set_plain(), "burst_b": set_plain((214, 226, 236))}
BARS = window_bars()
FRONT = rt.build_front()

NIK = load("nikhil_full", 900)
CHH = load("chhotu_full", 920)
NIK_SHOCK = load("nikhil_shocked", 700)
NIK_PALM = load("nikhil_facepalm", 720)
CHH_LAUGH = load("chhotu_laugh", 760)
MOTI_SLEEP = load("moti_sleepy", 230)
MOTI = load("moti_full", 420)
MOTI_HAPPY = load("moti_happy", 520)
BAB_CHARPAI = load("bablu_charpai", 720)
BAB_SIDE = load("bablu_sideeye", 760)
BAB_SMUG = load("bablu_smug", 640)
CHAM = load("chameli_full", 700)
CHAM_SMALL = load("chameli_full", 430)
CHAM_BLEAT = load("chameli_bleat", 560)


def walk(t, t0, t1, x0, x1, speed=3.2, amp=18):
    k = ease((t - t0) / (t1 - t0))
    moving = t0 <= t < t1
    bob = -abs(math.sin(t * math.pi * speed)) * amp if moving else 0
    rot = math.sin(t * math.pi * speed) * 2.2 if moving else 0
    return x0 + (x1 - x0) * k, bob, rot


def key_icon(fr, x, y, s=1.0):
    d = ImageDraw.Draw(fr)
    r = 18 * s
    d.ellipse((x - r, y - r, x + r, y + r), outline=(212, 164, 58, 255), width=int(8 * s))
    d.rectangle((x + r, y - 4 * s, x + r + 50 * s, y + 4 * s), fill=(212, 164, 58, 255))
    d.rectangle((x + r + 34 * s, y, x + r + 42 * s, y + 16 * s), fill=(212, 164, 58, 255))
    d.rectangle((x + r + 46 * s, y, x + r + 52 * s, y + 12 * s), fill=(212, 164, 58, 255))


def dim(fr, a, col=(30, 20, 10)):
    if a > 0:
        fr.alpha_composite(Image.new("RGBA", (W, H), col + (int(a),)))


# ---------------------------------------------------------------- the episode
def frame_at(t):
    # 1. village road  0 - 7
    if t < 7.0:
        fr = S["road"].copy()
        x, bob, rot = walk(t, 0, 4.6, -260, 420)
        speaker(fr, NIK, x, 1720 + bob, t, (), rot=rot)
        k = ease((t - 0.3) / 0.4) * (1 if t < 3.6 else ease((4.0 - t) / 0.4))
        caption(fr, "DIN 1 · KESARPUR", 190, alpha=k)
        if t >= LINES["n1"]:
            sub(fr, TEXT["n1"], 330, alpha=said(t, "n1", 0.4))
        return fr
    # 2. office front, locked, Moti asleep  7 - 12.4
    if t < 12.4:
        fr = S["front"].copy()
        hop = 0
        if 10.0 <= t < 10.5:
            hop = -math.sin((t - 10.0) / 0.5 * math.pi) * 30
        place(fr, MOTI_SLEEP, 545, 1395 + hop, scale=1 + 0.025 * math.sin(t * 2 * math.pi * 0.6))
        if not 10.0 <= t < 10.8:
            ImageDraw.Draw(fr).text((640, 1180 - ((t * 30) % 60)), "z z z", font=font(FB, 46), fill=(91, 125, 177, 220))
        else:
            ImageDraw.Draw(fr).text((620, 1200), "wuf.", font=font(FB, 54), fill=(59, 39, 22, 255))
        x, bob, rot = walk(t, 7.0, 8.0, 60, 250)
        speaker(fr, NIK, x, 1665 + bob, t, ("n2",), rot=rot)
        fr.alpha_composite(FRONT)
        p = said(t, "n2", 0.7)
        if p:
            bubble(fr, TEXT["n2"], 80, 380, 260, 760, pop=p)
        return fr
    # 3. close-up: shocked  12.4 - 16
    if t < 16.0:
        fr = S["burst_b"].copy()
        k = ease((t - 12.4) / 0.3)
        place(fr, NIK_SHOCK, W / 2, 1180, scale=0.75 + 0.25 * k, rot=math.sin(t * 40) * 1.5 if t < 12.9 else 0)
        for i, (txt, c) in enumerate((("Network: 0", (255, 255, 255, 255)), ("Bijli: 0", (255, 255, 255, 255)),
                                      ("Patience: 0", (255, 210, 63, 255)))):
            caption(fr, txt, 1290 + i * 125, 66, color=c, box=(30, 30, 30, 225), alpha=ease((t - 12.9 - i * 0.6) / 0.2))
        return fr
    # 4-5. neem tree: Bablu on his charpai  16 - 28.2
    if t < 28.2:
        fr = S["neem"].copy()
        speaker(fr, BAB_CHARPAI, 400, 1660, t, ("b1", "b2"))
        x, bob, rot = walk(t, 16.0, 16.8, 1250, 850)
        speaker(fr, NIK, x, 1700 + bob, t, ("n3", "n4"), rot=rot)
        for k_, bx, by, tx, ty in (("n3", 330, 300, 820, 760), ("b1", 120, 560, 380, 940),
                                  ("n4", 600, 380, 840, 760), ("b2", 120, 560, 380, 940)):
            p = said(t, k_, 0.6 if k_ != "n4" else 0.4)
            if p:
                bubble(fr, TEXT[k_], bx, by, tx, ty, maxw=560, pop=p)
        return fr
    # 6. office window: Chameli chewing a paper  28.2 - 34.2
    if t < 34.2:
        fr = S["window"].copy()
        chew = math.sin(t * 14) * 1.5
        place(fr, CHAM, 560, 1560 + abs(math.sin(t * 7)) * 4, rot=chew)
        if 30.0 <= t < 31.0:
            ImageDraw.Draw(fr).text((690, 840), "MEEEHH", font=font(FB, 58), fill=(59, 39, 22, 255))
        caption(fr, "Wo kaagaz = Sachiv ji ka", 1610, 52, box=(91, 30, 43, 235), alpha=ease((t - 31.0) / 0.3))
        caption(fr, "JOINING LETTER", 1720, 66, color=(255, 210, 63, 255), box=(91, 30, 43, 235),
                alpha=ease((t - 31.4) / 0.3))
        return fr
    # 7. close-ups: Nikhil done with life / Bablu: "Tha."  34.2 - 40.2
    if t < 40.2:
        if t < 37.7:
            fr = S["burst_b"].copy()
            dim(fr, 60)
            speaker(fr, NIK_PALM, W / 2, 1260, t, ("n5",), scale=1 + 0.03 * (t - 34.2) / 3.5)
            p = said(t, "n5", 0.6)
            if p:
                sub(fr, TEXT["n5"], 1380, 52, alpha=p)
        else:
            fr = S["burst"].copy()
            speaker(fr, BAB_SIDE, W / 2, 1300, t, ("b3",), scale=1.05)
            caption(fr, "Tha.", 1400, 120, color=(255, 210, 63, 255), box=(30, 30, 30, 230), alpha=said(t, "b3", 1.0))
        return fr
    # 8. lane: Chhotu runs in with chai, Moti follows  40.2 - 46.4
    if t < 46.4:
        fr = S["lane"].copy()
        speaker(fr, NIK, 210, 1720, t, ())
        mx, mb, mr = walk(t, 40.9, 42.0, 1350, 950, speed=6, amp=14)
        place(fr, MOTI, mx, 1760 + mb, rot=mr)
        cx, cb, cr = walk(t, 40.2, 41.3, 1350, 700, speed=5, amp=30)
        speaker(fr, CHH, cx, 1740 + cb, t, ("c1",), rot=cr * 1.4)
        p = said(t, "c1", 0.8)
        if p:
            bubble(fr, TEXT["c1"], 250, 330, 700, 800, maxw=600, pop=p)
        return fr
    # 9. office front: whistle, Chameli trots in, key, door opens  46.4 - 54.6
    if t < 54.6:
        fr = (S["front_open"] if t >= 52.6 else S["front_unlocked"] if t >= 51.6 else S["front"]).copy()
        place(fr, NIK, 210, 1665)
        if 46.4 <= t < 47.6:
            ImageDraw.Draw(fr).text((700, 640), "phweeet!", font=font(FB, 54), fill=(59, 39, 22, 255))
        gx, gb, gr = walk(t, 47.0, 48.6, 1300, 640, speed=7, amp=16)
        place(fr, CHAM_SMALL, gx, 1690 + gb, rot=gr)
        speaker(fr, CHH, 890, 1675, t, ("c2",))
        # key: from Chameli's neck -> padlock
        if 49.0 <= t < 51.6:
            k = ease((t - 50.6) / 0.9)
            kx, ky = gx + 40 + (560 - gx - 40) * k, 1450 + (1170 - 1450) * k - math.sin(k * math.pi) * 160
            key_icon(fr, kx, ky, 1.2)
        fr.alpha_composite(FRONT)
        p = said(t, "c2", 0.4)
        if p:
            bubble(fr, TEXT["c2"], 330, 420, 880, 760, maxw=560, pop=p)
        if 52.6 <= t < 53.6:
            ImageDraw.Draw(fr).text((390, 880), "kRRRiiich", font=font(FB, 50), fill=(59, 39, 22, 255))
        return fr
    # 10-11. inside: dusty office, power cut, Bablu at the door  54.6 - 64.2
    if t < 64.2:
        fr = S["inside"].copy()
        on = t < 58.0 or (58.0 <= t < 59.0 and int(t * 12) % 3 != 0)
        if on:  # bulb glow
            glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            ImageDraw.Draw(glow).ellipse((380, 160, 700, 480), fill=(255, 230, 150, 90))
            fr.alpha_composite(glow.filter(ImageFilter.GaussianBlur(40)))
        d = ImageDraw.Draw(fr)
        d.line([(640, 0), (640, 260)], fill=(60, 50, 40, 255), width=4)
        d.ellipse((618, 255, 662, 305), fill=(255, 236, 160, 255) if on else (120, 110, 90, 255))
        # dust motes
        for i in range(18):
            px = (i * 137 + t * 20 * (1 + i % 3)) % W
            py = (i * 211 + math.sin(t + i) * 40) % 1400 + 200
            d.ellipse((px, py, px + 5, py + 5), fill=(255, 250, 230, 120))
        speaker(fr, NIK, 470, 1760, t, ("n6",))
        if t >= 59.0:  # power cut: darkness everywhere except the doorway
            dark = Image.new("RGBA", (W, H), (14, 16, 30, 200))
            ImageDraw.Draw(dark).rectangle((760, 620, 1040, 1560), fill=(0, 0, 0, 0))
            fr.alpha_composite(dark)
            if t >= 59.7:  # Bablu leans into the doorway
                k = ease((t - 59.7) / 0.7)
                bx = 1240 + (900 - 1240) * k
                lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
                place(lay, BAB_SMUG, bx, 1420, rot=-6 + talk(t, "b4") * 2)
                ImageDraw.Draw(lay).rectangle((1040, 0, W, H), fill=(0, 0, 0, 0))
                mask = Image.new("L", (W, H), 0)
                ImageDraw.Draw(mask).rectangle((760, 620, 1040, 1560), fill=255)
                lay.putalpha(Image.composite(lay.getchannel("A"), Image.new("L", (W, H), 0), mask))
                fr.alpha_composite(lay)
            p = said(t, "b4", 0.5)
            if p:
                bubble(fr, TEXT["b4"], 220, 260, 880, 640, maxw=520, pop=p)
        else:
            p = said(t, "n6", 0.5)
            if p:
                bubble(fr, TEXT["n6"], 120, 1000, 470, 1180, maxw=560, pop=p)
        if 59.0 <= t < 59.8:
            caption(fr, "*click*", 1700, 50, color=(255, 255, 255, 255), box=(0, 0, 0, 0))
        return fr
    # 12. Chhotu laughing, the animals, end card  64.2 - 72
    fr = S["burst"].copy()
    k = ease((t - 64.2) / 0.3)
    speaker(fr, CHH_LAUGH, W / 2, 1200, t, ("c3",), scale=0.8 + 0.2 * k)
    p = said(t, "c3", 0.4)
    if p:
        sub(fr, TEXT["c3"], 1270, 54, alpha=p)
    if t >= 67.4:
        place(fr, CHAM_BLEAT, 250, 1880, scale=0.6 + 0.4 * ease((t - 67.4) / 0.25))
    if t >= 67.8:
        place(fr, MOTI_HAPPY, 830, 1880, scale=0.6 + 0.4 * ease((t - 67.8) / 0.25), rot=math.sin(t * 12) * 4)
    if t >= 68.8:
        k5 = ease((t - 68.8) / 0.35)
        fr.alpha_composite(Image.new("RGBA", (W, H), (243, 230, 207, int(240 * k5))))
        caption(fr, "KESARPUR KARYALAY", 760, 84, box=(91, 30, 43, 240), alpha=k5)
        caption(fr, "Ep 1 · Pehla Din", 900, 64, color=(59, 39, 22, 255), box=(0, 0, 0, 0), alpha=k5)
        caption(fr, "Agla episode: Pradhan ji ka darbaar", 1080, 40, color=(120, 100, 80, 255), box=(0, 0, 0, 0),
                alpha=ease((t - 69.4) / 0.4))
    return fr


# ---------------------------------------------------------------- sound
def synth(name, expr, dur):
    p = os.path.join(WORK, name + ".wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i",
                    f"aevalsrc='{expr}':s=44100:d={dur}", "-ac", "2", p], check=True)
    return p


def build_audio(out):
    step = synth("step", "0.35*sin(2*PI*90*t)*exp(-40*t)", 0.12)
    pop = synth("pop", "0.4*sin(2*PI*(500+900*t)*t)*exp(-14*t)", 0.25)
    whoosh = synth("whoosh", "0.25*sin(2*PI*(300-200*t)*t)*sin(PI*t/0.6)", 0.6)
    whistle = synth("whistle", "0.3*sin(2*PI*(1900+500*gt(t,0.35))*t+3*sin(2*PI*7*t))*(lt(t,0.3)+gt(t,0.4))", 0.8)
    clop = synth("clop", "0.4*sin(2*PI*700*t)*exp(-60*t)+0.2*sin(2*PI*1300*t)*exp(-80*t)", 0.1)
    creak = synth("creak", "0.18*sin(2*PI*(140+60*sin(2*PI*3*t))*t)*(0.6+0.4*sin(2*PI*31*t))*sin(PI*t/1.1)", 1.1)
    click = synth("click", "0.5*sin(2*PI*2400*t)*exp(-120*t)", 0.08)
    hum = synth("hum", "0.03*sin(2*PI*100*t)+0.015*sin(2*PI*200*t)", 4.4)
    bird = synth("bird", "0.12*sin(2*PI*(3200+900*sin(2*PI*14*t))*t)*lt(mod(t,0.25),0.12)", 1.0)
    tractor = synth("tractor", "0.06*sin(2*PI*48*t)*(0.6+0.4*sin(2*PI*9*t))", 6.0)
    ding = synth("ding", "0.4*(sin(2*PI*1318*t)+0.6*sin(2*PI*1975*t))*exp(-6*t)", 1.2)
    ap = lambda n: os.path.join(A, n)
    cues = [(os.path.join(WORK, FILES[k] + ".wav"), LINES[k], 1.25) for k in LINES]
    cues += [(bird, 0.2, 0.7), (bird, 3.1, 0.5), (tractor, 0.5, 0.8)]
    cues += [(step, 0.3 + i * 0.31, 0.6) for i in range(14)] + [(step, 7.0 + i * 0.31, 0.6) for i in range(3)]
    cues += [(ap("sfx_wuf.mp3"), 9.9, 0.9), (whoosh, 12.3, 1)] + [(pop, 12.9 + i * 0.6, 1) for i in range(3)]
    cues += [(step, 16.0 + i * 0.3, 0.6) for i in range(3)]
    cues += [(ap("sfx_bell.mp3"), 28.4, 0.8), (ap("sfx_bleat.mp3"), 29.9, 1.0), (pop, 31.0, 0.8), (pop, 31.4, 0.8)]
    cues += [(whoosh, 34.1, 0.8), (pop, 37.8, 0.9)]
    cues += [(step, 40.2 + i * 0.2, 0.8) for i in range(6)] + [(step, 40.9 + i * 0.17, 0.4) for i in range(6)]
    cues += [(whistle, 46.5, 1), (ap("sfx_bell.mp3"), 47.2, 0.8)] + [(clop, 47.0 + i * 0.18, 0.7) for i in range(9)]
    cues += [(ap("sfx_bell.mp3"), 50.6, 0.6), (click, 51.55, 1), (creak, 52.5, 1)]
    cues += [(hum, 54.6, 1), (click, 58.95, 1.2), (whoosh, 59.6, 0.5)]
    cues += [(pop, 64.2, 0.8), (ap("sfx_bleat.mp3"), 67.3, 0.9), (ap("sfx_wuf.mp3"), 67.7, 0.7), (ding, 68.8, 0.9)]
    # music: 25s loop crossfaded to cover the episode, ducked under dialogue
    mus = os.path.join(WORK, "music_long.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", ap("music.mp3"), "-i", ap("music.mp3"),
                    "-i", ap("music.mp3"), "-filter_complex",
                    "[0][1]acrossfade=d=2[a];[a][2]acrossfade=d=2,atrim=0:" + str(DUR) +
                    f",afade=t=in:d=1,afade=t=out:st={DUR - 3}:d=3,volume=0.55",
                    "-ac", "2", "-ar", "44100", mus], check=True)
    inputs, filt, labels = [], [], []
    for i, (f_, st, v) in enumerate(cues):
        inputs += ["-i", f_]
        ms = int(st * 1000)
        filt.append(f"[{i}:a]aresample=44100,aformat=channel_layouts=stereo,volume={v},adelay={ms}|{ms}[a{i}]")
        labels.append(f"[a{i}]")
    n = len(cues)
    inputs += ["-i", mus]
    filt.append("".join(labels) + f"amix=inputs={n}:normalize=0[fx]")
    filt.append("[fx]asplit=2[fx1][sc]")
    filt.append(f"[{n}:a][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[duck]")
    filt.append(f"[fx1][duck]amix=inputs=2:normalize=0,alimiter=limit=0.92,apad,atrim=0:{DUR}[out]")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", ";".join(filt),
                    "-map", "[out]", "-c:a", "aac", "-b:a", "192k", out], check=True)


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "stills":  # quick contact sheet
        ts = [float(x) for x in sys.argv[2:]]
        ims = [frame_at(t).convert("RGB").resize((270, 480)) for t in ts]
        sheet = Image.new("RGB", (270 * len(ims), 480))
        for i, im in enumerate(ims):
            sheet.paste(im, (i * 270, 0))
        sheet.save(os.path.join(WORK, "stills.jpg"))
        sys.exit()
    vid = os.path.join(WORK, "video.mp4")
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium",
                           "-crf", "19", "-pix_fmt", "yuv420p", vid], stdin=subprocess.PIPE)
    for i in range(int(DUR * FPS)):
        ff.stdin.write(frame_at(i / FPS).convert("RGB").tobytes())
        if i % 300 == 0:
            print("frame", i, flush=True)
    ff.stdin.close(); ff.wait()
    aud = os.path.join(WORK, "audio.m4a")
    build_audio(aud)
    out = os.path.join(D, "Kesarpur_Ep1_Pehla_Din.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", vid, "-i", aud, "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-c:a", "copy", "-shortest", "-movflags", "+faststart", out], check=True)
    print(out)
