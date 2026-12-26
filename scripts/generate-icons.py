#!/usr/bin/env python3
"""Draws every Battspan icon in assets/images. Needs Pillow.

Run from the project root: python3 scripts/generate-icons.py
Shapes use the 1024 px grid of the logo design. Keep them in step with src/components/brand-logo.tsx.
"""
from pathlib import Path

from PIL import Image, ImageDraw

OUT = Path("assets/images")
GRID = 1024
OVERSAMPLE = 4

BODY = (150, 322, 810, 702)
BODY_RADIUS = 96
GAPS = ((376, 424), (636, 684))
SPAN = (424, 322, 636, 702)
TERMINAL = (838, 432, 894, 592)
TERMINAL_RADIUS = 28
MARK_BOX = (150, 322, 894, 702)


def draw_mark(shell, span):
    """The mark on a transparent 1024 px square."""
    size = GRID * OVERSAMPLE
    image = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)

    def box(values):
        x0, y0, x1, y1 = (value * OVERSAMPLE for value in values)
        return (x0, y0, x1 - 1, y1 - 1)

    draw.rounded_rectangle(box(BODY), BODY_RADIUS * OVERSAMPLE, fill=shell)
    for left, right in GAPS:
        draw.rectangle(box((left, BODY[1], right, BODY[3])), fill=(0, 0, 0, 0))
    draw.rectangle(box(SPAN), fill=span)
    draw.rounded_rectangle(box(TERMINAL), TERMINAL_RADIUS * OVERSAMPLE, fill=shell)
    return image


def square(size, mark, background=None, mark_width=None):
    """Centres the mark, or keeps the design's own position when mark_width is None."""
    canvas = Image.new("RGBA", (GRID, GRID), background or (0, 0, 0, 0))
    if mark_width is None:
        layer = mark.resize((GRID, GRID), Image.LANCZOS)
        canvas.alpha_composite(layer)
    else:
        crop = mark.crop(tuple(value * OVERSAMPLE for value in MARK_BOX))
        layer = crop.resize((mark_width, round(mark_width * crop.height / crop.width)), Image.LANCZOS)
        canvas.alpha_composite(layer, ((GRID - layer.width) // 2, (GRID - layer.height) // 2))
    result = canvas.resize((size, size), Image.LANCZOS)
    # App Store icons must not have an alpha channel.
    return result.convert("RGB") if background else result


light = draw_mark("#FFFFFF", "#A9E0C6")
dark = draw_mark("#9FD2E3", "#4CC38A")
tinted = draw_mark("#8D949A", "#FFFFFF")
mono = draw_mark("#FFFFFF", "#FFFFFF")

square(1024, light, "#17607A").save(OUT / "icon.png")
square(1024, dark, "#11181C").save(OUT / "icon-dark.png")
square(1024, tinted, "#2B2E33").save(OUT / "icon-tinted.png")
square(48, light, "#17607A").save(OUT / "favicon.png")
square(512, light, mark_width=600).save(OUT / "splash-icon.png")
square(512, dark, mark_width=600).save(OUT / "splash-icon-dark.png")
# Android crops the edges of these two, so the mark is smaller.
square(512, light, mark_width=540).save(OUT / "android-icon-foreground.png")
square(432, mono, mark_width=540).save(OUT / "android-icon-monochrome.png")
