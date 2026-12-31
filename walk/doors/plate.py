from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
import numpy as np

CN = os.environ.get("CJK_FONT", "NotoSansCJKsc-Regular.otf")
EN = os.environ.get("LATIN_FONT", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf")


def row(cr, en):
    w, h = 1536, 192
    ink = Image.new("L", (w, h))
    d = ImageDraw.Draw(ink)

    def spaced(c, cntr, size, font, gap, stroke):
        f = ImageFont.truetype(font, size)
        x = cntr - (sum(f.getlength(a) for a in c) + gap * (len(c) - 1)) / 2
        for ch in c:
            d.text((x, 89), ch, 255, anchor="lm", font=f, stroke_width=stroke)
            x += gap + f.getlength(ch)

    spaced(cr, 346, 105, CN, 7, 2)
    spaced(en, 1070, 75, EN, 5, 1)
    d.rounded_rectangle((684, 56, 688, 135), radius=2, fill=245)
    q = np.asarray(ink, dtype="float32") / 255
    blur = lambda r: np.asarray(ink.filter(ImageFilter.GaussianBlur(r)), dtype="float32") / 255
    g = blur(1.5)
    yy, xx = np.ogrid[0:h, 0:w]
    y, x = np.gradient(g)
    tone = np.clip(
        0.795 + 0.123 * np.sin((yy + 0.052 * xx) * 0.029) + 0.701 * y + 0.47 * x, 0.38, 1.05
    )
    ao = np.clip(1.0 - 0.68 * np.roll(np.roll(blur(5), 7, axis=0), -2, axis=1), 0.21, 1.0)
    base = ([32, 47, 53] if en[0] == "L" else [61, 52, 46]) * ao[:, :, None]
    bg = (
        base
        * (0.95 + 0.11 * np.cos(yy / 31) + np.random.default_rng(6).normal(0, 0.013, (h, 1)))[
            :, :, None
        ]
    )
    front = ([243, 245, 236] if en[0] == "L" else [255, 241, 204]) * tone[:, :, None]
    a = bg
    for i in range(6, -1, -1):
        c = front * np.clip(0.36 + 0.15 * (6 - i), 0.45, 1.0) if i else front
        m = np.roll(np.roll(q, i, axis=0), -(i // 3), axis=1)[:, :, None]
        a = a * (1 - m) + m * c
    return np.clip(a, 0, 255).astype("uint8")


im = Image.fromarray(
    np.vstack([row("琳恩图书馆", "LYNN LIBRARY"), row("一丹图书馆", "YIDAN LIBRARY")])
)
im.save("plates.webp", quality=93, method=5)
