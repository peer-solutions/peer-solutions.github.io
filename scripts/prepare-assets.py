"""One-off asset preparation for the Peer Solutions site.

Run once from the repo root. Outputs are committed; this script is not part of
the build. It only crops, scales and composites -- it never redraws the logo.
"""
import shutil
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve()
REPO = Path("/Users/dimitribilenkin/Documents/workspace/peersolutions")
SRC = REPO / "peer-solutions-assets"
ASSETS = REPO / "src" / "assets"
POSTS = ASSETS / "posts"
PUBLIC = REPO / "public"

PAPER = (0xFE, 0xFA, 0xF5)   # --ps-paper
PALE = (0xE1, 0xE9, 0xD0)    # --ps-green-pale

for d in (POSTS, PUBLIC):
    d.mkdir(parents=True, exist_ok=True)


def trim(name: str) -> Image.Image:
    """Crop a transparent PNG to its alpha bounding box."""
    im = Image.open(SRC / name).convert("RGBA")
    bbox = im.getchannel("A").getbbox()
    out = im.crop(bbox)
    print(f"  {name}: {im.size} -> {out.size}  (bbox {bbox})")
    return out


print("Trimming logos:")
logo_full = trim("logo-full.png")
logo_mark = trim("logo-mark.png")
logo_full.save(ASSETS / "logo-full.png")
logo_mark.save(ASSETS / "logo-mark.png")

print("Copying post flyers (untouched -- Astro resizes at build):")
for f in ("post-2026-02-25-update.png", "post-pre-exam-prep.png"):
    shutil.copy2(SRC / f, POSTS / f)
    print(f"  {f}")


def contain(im: Image.Image, box_w: int, box_h: int) -> Image.Image:
    """Scale to fit inside box_w x box_h, preserving aspect ratio."""
    scale = min(box_w / im.width, box_h / im.height)
    size = (max(1, round(im.width * scale)), max(1, round(im.height * scale)))
    return im.resize(size, Image.LANCZOS)


# ── apple-touch-icon: 180x180, flattened. iOS composites alpha to black, so
#    this one must not ship with a transparency channel.
print("Generating public/apple-touch-icon.png:")
icon = Image.new("RGB", (180, 180), PAPER)
mark = contain(logo_mark, 150, 150)
icon.paste(mark, ((180 - mark.width) // 2, (180 - mark.height) // 2), mark)
icon.save(PUBLIC / "apple-touch-icon.png")
print("  180x180, no alpha channel")

# ── OG image: 1200x630, lockup centred on paper. The raw logo is 1009x779 and
#    transparent -- wrong ratio for a link preview, and several platforms
#    render its alpha black.
#
#    No decorative triangle here: the lockup already contains one, and a second
#    behind it just reads as a muddy overlap.
print("Generating public/og-image.png:")
og = Image.new("RGB", (1200, 630), PAPER)

lockup = contain(logo_full, 820, 470)
og.paste(lockup, ((1200 - lockup.width) // 2, (630 - lockup.height) // 2), lockup)
og.save(PUBLIC / "og-image.png")
print("  1200x630")

print("\nDone.")
