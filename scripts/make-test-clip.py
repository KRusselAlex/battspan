#!/usr/bin/env python3
"""Draws assets/video/test-clip.mp4, the clip of the Video test. Everything in it is made here.

Needs Python with Pillow, and GStreamer with x264enc. Run: python3 scripts/make-test-clip.py
Do not change the clip without raising the test version: older results would not be comparable.
"""

import math
import random
import subprocess
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

WIDTH, HEIGHT, FPS, SECONDS = 1920, 1080, 30, 8
KILOBITS = 3000
FRAMES = FPS * SECONDS
TARGET = Path(__file__).resolve().parent.parent / "assets/video/test-clip.mp4"

# Battspan's colours.
DARK, SHELL, SPAN = (14, 16, 17), (23, 96, 122), (63, 163, 124)


def background() -> Image.Image:
    """A soft pattern whose left and right edges meet, so that it can scroll forever."""
    rng = random.Random(1)
    image = Image.new("RGB", (WIDTH, HEIGHT), DARK)
    draw = ImageDraw.Draw(image)
    for _ in range(260):
        x, y, r = rng.randrange(WIDTH), rng.randrange(HEIGHT), rng.randrange(20, 120)
        shade = rng.uniform(0.2, 0.7)
        colour = tuple(int(part * shade) for part in rng.choice((SHELL, SPAN)))
        for shift in (-WIDTH, 0, WIDTH):
            draw.ellipse((x + shift - r, y - r, x + shift + r, y + r), fill=colour)
    # Blur a copy repeated three times, so that the blur also meets at the edges.
    wide = Image.new("RGB", (WIDTH * 3, HEIGHT))
    for index in range(3):
        wide.paste(image, (WIDTH * index, 0))
    return wide.filter(ImageFilter.GaussianBlur(3)).crop((WIDTH, 0, WIDTH * 2, HEIGHT))


def frame(base: Image.Image, number: int) -> Image.Image:
    part = number / FRAMES
    image = ImageChops.offset(base, int(WIDTH * part), 0)
    draw = ImageDraw.Draw(image)
    for index in range(12):
        # Whole numbers of turns, so that the last frame leads back to the first.
        angle = 2 * math.pi * (part * (1 + index % 3) + index / 12)
        x = WIDTH / 2 + math.cos(angle) * (200 + 55 * index)
        y = HEIGHT / 2 + math.sin(angle) * (120 + 28 * index)
        r = 34 + 4 * index
        draw.ellipse((x - r, y - r, x + r, y + r), fill=SPAN if index % 2 else (190, 224, 234))
    return image


def main() -> None:
    TARGET.parent.mkdir(parents=True, exist_ok=True)
    pipeline = (
        f"fdsrc ! rawvideoparse width={WIDTH} height={HEIGHT} format=rgb framerate={FPS}/1"
        " ! videoconvert ! video/x-raw,format=I420"
        f" ! x264enc bitrate={KILOBITS} key-int-max={FPS * 2} speed-preset=medium"
        " ! video/x-h264,profile=high,stream-format=avc,alignment=au ! mp4mux faststart=true"
        f" ! filesink location={TARGET}"
    )
    encoder = subprocess.Popen(["gst-launch-1.0", "-q", *pipeline.split()], stdin=subprocess.PIPE)
    assert encoder.stdin
    base = background()
    for number in range(FRAMES):
        encoder.stdin.write(frame(base, number).tobytes())
    encoder.stdin.close()
    if encoder.wait():
        raise SystemExit("GStreamer could not make the clip")
    print(f"{TARGET} ({TARGET.stat().st_size / 1e6:.1f} MB)")


if __name__ == "__main__":
    main()
