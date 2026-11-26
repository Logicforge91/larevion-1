"""Render the tracked Larevion PNG brand assets without a browser dependency."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
BRAND = PUBLIC / "branding" / "larevion-technologies-logo.png"

MIDNIGHT = (16, 29, 56)
RED = (229, 45, 53)
CLOUD = (245, 247, 250)
SLATE = (101, 115, 138)


def rounded_mask(size, radius):
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), radius=radius, fill=255)
    return mask


def load_mark():
    source = Image.open(BRAND).convert("RGBA")
    # Keep the emblem clear of the first wordmark letter in the source image.
    mark = source.crop((28, 185, 515, 690))
    pixels = mark.load()

    for y in range(mark.height):
        for x in range(mark.width):
            r, g, b, _ = pixels[x, y]
            if r > 224 and g > 224 and b > 224:
                pixels[x, y] = (0, 0, 0, 0)
            elif r > 120 and r > g * 1.28 and r > b * 1.2:
                pixels[x, y] = (*RED, 255)
            elif b > r * 1.12 or (r < 125 and g < 125 and b < 155):
                pixels[x, y] = (*CLOUD, 255)
            else:
                pixels[x, y] = (*SLATE, 255)

    return mark


def render_transparent_wordmark():
    source = Image.open(BRAND).convert("RGBA")
    wordmark = source.crop((42, 208, 1612, 718))
    pixels = wordmark.load()

    for y in range(wordmark.height):
        for x in range(wordmark.width):
            r, g, b, _ = pixels[x, y]
            if r > 224 and g > 224 and b > 224:
                pixels[x, y] = (0, 0, 0, 0)
            elif r > 120 and r > g * 1.28 and r > b * 1.2:
                pixels[x, y] = (*RED, 255)
            elif b > r * 1.12 or (r < 125 and g < 125 and b < 155):
                pixels[x, y] = (*CLOUD, 255)
            else:
                pixels[x, y] = (*SLATE, 255)

    return wordmark


def render_icon(size):
    canvas = Image.new("RGBA", (size, size), MIDNIGHT + (255,))
    draw = ImageDraw.Draw(canvas)
    radius = round(size * 0.24)
    draw.rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=MIDNIGHT, outline=SLATE + (150,), width=max(2, round(size * 0.016)))

    mark = load_mark()
    mark.thumbnail((round(size * 0.78), round(size * 0.78)), Image.LANCZOS)
    x = (size - mark.width) // 2
    y = (size - mark.height) // 2
    canvas.alpha_composite(mark, (x, y))
    return canvas.convert("RGB")


def render_social_preview():
    width, height = 1200, 630
    canvas = Image.new("RGBA", (width, height), MIDNIGHT + (255,))
    draw = ImageDraw.Draw(canvas)

    grid = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    grid_draw = ImageDraw.Draw(grid)
    for x in range(0, width + 1, 48):
        grid_draw.line((x, 0, x, height), fill=CLOUD + (14,), width=1)
    for y in range(0, height + 1, 48):
        grid_draw.line((0, y, width, y), fill=CLOUD + (14,), width=1)
    canvas.alpha_composite(grid)

    glow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    glow_draw.ellipse((710, -160, 1320, 450), fill=RED + (58,))
    glow = glow.filter(ImageFilter.GaussianBlur(72))
    canvas.alpha_composite(glow)

    draw = ImageDraw.Draw(canvas)
    draw.rounded_rectangle((64, 64, 1135, 565), radius=28, fill=MIDNIGHT + (215,), outline=CLOUD + (42,), width=2)
    draw.line((116, 119, 335, 119), fill=RED + (230,), width=3)
    draw.ellipse((112, 115, 122, 125), fill=RED + (255,))

    source = Image.open(BRAND).convert("RGB")
    logo = source.crop((42, 208, 1612, 718))
    logo.thumbnail((930, 330), Image.LANCZOS)
    panel = Image.new("RGBA", (1000, 350), CLOUD + (255,))
    panel_mask = rounded_mask(panel.size, 20)
    panel.putalpha(panel_mask)
    logo_x = (panel.width - logo.width) // 2
    logo_y = (panel.height - logo.height) // 2
    panel.paste(logo, (logo_x, logo_y))
    canvas.alpha_composite(panel, (100, 171))

    return canvas.convert("RGB")


def main():
    icon_outputs = [(180, "apple-touch-qy.png"), (192, "icon-qy-192.png"), (512, "icon-qy-512.png")]
    icon_dir = PUBLIC / "icons"
    icon_dir.mkdir(parents=True, exist_ok=True)
    for size, name in icon_outputs:
        render_icon(size).save(icon_dir / name, format="PNG", optimize=True)

    render_transparent_wordmark().save(PUBLIC / "branding" / "larevion-technologies-logo-transparent.png", format="PNG", optimize=True)
    render_social_preview().save(PUBLIC / "og-image-qy.png", format="PNG", optimize=True)
    print("Rendered Larevion application icons and social preview.")


if __name__ == "__main__":
    main()
