"""Stop-motion frames of the whale-tail stamp, cut from the stamp itself.

    python3 scripts/brand/tail-frames.py          # writes public/logo-tail-frames.webp
    python3 scripts/brand/tail-frames.py --sheet  # also a contact sheet in /tmp

Source: public/logo-mark.webp, the owner's painted tail (240 x 181, alpha
only, used as a CSS mask). Nothing is redrawn. The stamp is split into two
pieces of the same scan, the tail and the sea, and each frame moves, tilts or
sinks the tail and nudges the sea a pixel, the way a cut-out is pushed about
under a stop-motion camera. The spray is short pieces of the painted sea
lifted above the waterline, so it carries the same brush.

Output: one horizontal strip of FRAMES, alpha only. Each frame is the logo's
box with PAD added above and to the sides, so a flick can leave the box the
logo sits in; frame 0 is the logo exactly, at the bottom centre of its frame.
The CSS (app/globals.css, "The tail in motion") steps through the strip.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "public/logo-mark.webp"
OUT = ROOT / "public/logo-tail-frames.webp"

# Measured on the scan (1x px). The stem crosses the waterline between the
# painted ripples on either side of it; its foot is at y=135.
STEM_X = (98, 143)
SIDE_TOP = 123      # where the first side ripples start
SURFACE = 136       # the tail is cut off below this line
PIVOT = (120, 135)  # foot of the stem
S = 3               # work at 3x so tilting does not blur the hatching
PAD_X, PAD_TOP = 16, 22  # room for the flick; mirrored in app/globals.css

alpha = np.asarray(Image.open(SRC))[..., 3].astype(np.float32)
H, W = alpha.shape
yy, xx = np.mgrid[0:H, 0:W]
is_tail = (yy < SIDE_TOP) | ((yy <= 135) & (xx >= STEM_X[0]) & (xx <= STEM_X[1]))
TAIL = np.where(is_tail, alpha, 0)
SEA = np.where(is_tail, 0, alpha)


def pad(a):
    return np.pad(a, ((PAD_TOP, 0), (PAD_X, PAD_X)))


ALPHA, TAIL, SEA = pad(alpha), pad(TAIL), pad(SEA)
H, W = ALPHA.shape
SURFACE += PAD_TOP
PIVOT = (PIVOT[0] + PAD_X, PIVOT[1] + PAD_TOP)


def big(a):
    return Image.fromarray(a.astype(np.uint8), "L").resize((W * S, H * S), Image.LANCZOS)


TAIL_B, SEA_B = big(TAIL), big(SEA)


def place_tail(sink=0.0, tilt=0.0, lift=0.0):
    """sink: 0 = as painted, 1 = gone under. tilt: degrees, + leans right."""
    img = TAIL_B
    px, py = PIVOT[0] * S, PIVOT[1] * S
    if tilt:
        img = img.rotate(-tilt, resample=Image.BICUBIC, center=(px, py))
    dy = int(round((sink * 134 - lift) * S))
    out = Image.new("L", img.size, 0)
    out.paste(img, (0, dy))
    a = np.asarray(out).copy()
    a[SURFACE * S:, :] = 0  # under the sea
    return a


def place_sea(dx=0, stretch=1.0):
    img = SEA_B
    if stretch != 1.0:
        w = int(round(W * S * stretch))
        st = img.resize((w, H * S), Image.LANCZOS)
        img = Image.new("L", (W * S, H * S), 0)
        img.paste(st, ((W * S - w) // 2, 0))
    out = Image.new("L", img.size, 0)
    out.paste(img, (dx * S, 0))
    return np.asarray(out)


# Spray: short dabs lifted out of the painted sea (1x coords of the pieces,
# in the padded frame), tipped up like water thrown off the flukes.
DABS = [(x + PAD_X, y + PAD_TOP, w, h) for x, y, w, h in
        [(70, 137, 24, 5), (100, 137, 18, 5), (126, 137, 24, 5), (150, 137, 18, 5)]]


def spray(points):
    """points: (dab index, x, y, angle) in 1x px of the padded frame."""
    out = np.zeros((H * S, W * S), np.float32)
    sea = SEA_B
    for i, x, y, ang in points:
        sx, sy, w, h = DABS[i]
        piece = sea.crop((sx * S, sy * S, (sx + w) * S, (sy + h) * S))
        piece = np.asarray(piece.rotate(ang, resample=Image.BICUBIC, expand=True))
        hh, ww = piece.shape
        x0, y0 = int(x * S - ww / 2), int(y * S - hh / 2)
        out[y0:y0 + hh, x0:x0 + ww] = np.maximum(out[y0:y0 + hh, x0:x0 + ww], piece)
    return out


def frame(tail=None, sea=None, dabs=()):
    a = np.zeros((H * S, W * S), np.float32)
    if tail is not None:
        a = np.maximum(a, tail)
    a = np.maximum(a, sea if sea is not None else place_sea())
    if dabs:
        a = np.maximum(a, spray(dabs))
    return Image.fromarray(a.clip(0, 255).astype(np.uint8), "L").resize((W, H), Image.LANCZOS)


def at(x, y):
    """Spray positions are written in the logo's own 1x coordinates."""
    return x + PAD_X, y + PAD_TOP


def dabs(*pts):
    return [(i, *at(x, y), a) for i, x, y, a in pts]


# The motion: up, a flick to one side and back, down it goes, the sea
# closes, the tips come back up. Order matters: the CSS names frames by
# index.
FRAMES = [
    Image.fromarray(ALPHA.astype(np.uint8), "L"),                 # 0 the logo, exactly
    frame(place_tail(tilt=-8, lift=4), place_sea(dx=1)),          # 1 leans left
    frame(place_tail(tilt=7, lift=8), place_sea(dx=-1),           # 2 flicks right, throws water
          dabs=dabs((0, 20, 26, 78), (1, 10, 52, 84), (2, 246, 38, -76), (3, 238, 62, -82))),
    frame(place_tail(sink=0.3, tilt=2), place_sea(dx=1),          # 3 going down, water falls
          dabs=dabs((1, 8, 72, 80), (0, 16, 98, 86), (3, 240, 76, -80), (2, 232, 100, -86))),
    frame(place_tail(sink=0.62, tilt=-1), place_sea(dx=0),        # 4 halfway under
          dabs=dabs((1, 6, 118, 88), (3, 234, 114, -88))),
    frame(place_tail(sink=0.88), place_sea(dx=-1)),               # 5 only the tips
    frame(None, place_sea(dx=0, stretch=1.07)),                   # 6 the sea closes, wider
    frame(None, place_sea(dx=1)),                                 # 7 calm sea
    frame(place_tail(sink=0.78, tilt=-3), place_sea(dx=-1)),      # 8 tips come up
    frame(place_tail(sink=0.4, tilt=-2), place_sea(dx=0)),        # 9 rising
]

strip = Image.new("L", (W * len(FRAMES), H), 0)
for i, f in enumerate(FRAMES):
    strip.paste(f, (i * W, 0))

rgba = Image.new("RGBA", strip.size, (0, 0, 0, 0))
rgba.putalpha(strip)
rgba.save(OUT, "WEBP", quality=90, alpha_quality=60, method=6)
print(f"{OUT.relative_to(ROOT)}: {len(FRAMES)} frames of {W}x{H} (pad x {PAD_X}, top {PAD_TOP}), {OUT.stat().st_size} bytes")

if "--sheet" in sys.argv:
    sheet = Image.new("RGB", strip.size, (244, 239, 230))
    ink = Image.new("RGB", strip.size, (38, 84, 172))
    sheet.paste(ink, (0, 0), strip)
    sheet.save("/tmp/tail-sheet.png")
    print("/tmp/tail-sheet.png")
