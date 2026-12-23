"""
Builds the GoFull "Full G" marks for both sites from one set of geometry.

The mark is a G whose counter is filled solid: an open ring, a disc in the
middle and a bar that joins the disc to the ring. Nothing inside is left empty.
The ring is neutral (ink, or paper on dark) and the filled part carries the
brand colour.

Outputs, per site:
  docs/brand/<site>/          symbol, mono, reversed, small cut, tile, lockups (SVG)
  apps/<site>/public/brand/mark.svg   app tile (also used by the manifest)
  apps/<site>/src/app/icon.svg        favicon tile, small-size cut
  apps/<site>/.brand-build/           SVG sources for the PNG/ICO step

The wordmark in the lockups is outlined from the TTFs in apps/<site>/src/og/fonts,
so the SVGs have no live text.

Needs: python3 with fonttools (`pip install fonttools`).
PNG/ICO rendering: scripts/brand/render.sh (usage in DESIGN.md, "Brand marks, icons and social cards").
"""

from __future__ import annotations

import math
import sys
from dataclasses import dataclass
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[2]


def n(v: float) -> str:
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s == "-0" else s


@dataclass(frozen=True)
class Geometry:
    """Full G on a 256 grid, centred on (128, 128)."""

    R: float  # ring outer radius
    t: float  # ring thickness
    disc: float  # counter disc radius
    bar: float  # bar height
    aperture: float  # opening above the bar, degrees from the horizontal

    def scaled(self, k: float) -> "Geometry":
        return Geometry(self.R * k, self.t * k, self.disc * k, self.bar * k, self.aperture)


# Large master and the small-size cut (thicker ring, wider gap) for 16-48 px.
MASTER = Geometry(R=104, t=30, disc=54, bar=28, aperture=38)
SMALL = Geometry(R=108, t=37, disc=42, bar=36, aperture=46)


def pt(c: float, radius: float, deg: float) -> tuple[float, float]:
    a = math.radians(deg)
    return c + radius * math.cos(a), c - radius * math.sin(a)


def ring_path(g: Geometry, c: float = 128) -> str:
    r = g.R - g.t
    o1 = pt(c, g.R, g.aperture)
    i1 = pt(c, r, g.aperture)
    o2 = pt(c, g.R, 0)
    i2 = pt(c, r, 0)
    return (
        f"M{n(o1[0])} {n(o1[1])}A{n(g.R)} {n(g.R)} 0 1 0 {n(o2[0])} {n(o2[1])}"
        f"L{n(i2[0])} {n(i2[1])}A{n(r)} {n(r)} 0 1 1 {n(i1[0])} {n(i1[1])}Z"
    )


def fill_path(g: Geometry, c: float = 128) -> str:
    """Disc plus the bar that runs out to the ring's outer edge."""
    h = g.bar / 2
    x_edge = c + math.sqrt(g.R**2 - h**2)
    bar = f"M{n(c)} {n(c - h)}H{n(x_edge)}A{n(g.R)} {n(g.R)} 0 0 1 {n(x_edge)} {n(c + h)}H{n(c)}Z"
    d = g.disc
    disc = f"M{n(c - d)} {n(c)}a{n(d)} {n(d)} 0 1 1 {n(2 * d)} 0a{n(d)} {n(d)} 0 1 1 {n(-2 * d)} 0Z"
    return bar + disc


def symbol(g: Geometry, ring: str, fill: str, size: int = 256, c: float = 128) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}">'
        f'<path fill="{ring}" d="{ring_path(g, c)}"/><path fill="{fill}" d="{fill_path(g, c)}"/></svg>'
    )


def tile(g: Geometry, bg: str, ring: str, fill: str, k: float, rx: float) -> str:
    gg = g.scaled(k)
    rect = f'<rect width="256" height="256" rx="{n(rx)}" fill="{bg}"/>' if rx >= 0 else ""
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">'
        f'{rect}<path fill="{ring}" d="{ring_path(gg)}"/><path fill="{fill}" d="{fill_path(gg)}"/></svg>'
    )


@dataclass(frozen=True)
class Site:
    key: str
    app: str
    name: str
    font: str
    ink: str
    paper: str
    brand: str  # filled part on light grounds
    brand_on_dark: str  # filled part on dark grounds
    tile_bg: str
    tile_ring: str
    tile_fill: str
    # The name as set in the lockup, and which of its characters take the brand colour.
    wordmark: str = ""
    accent: frozenset[int] = frozenset()


SITES = [
    Site(
        key="bitcoin",
        app="gofullbitcoin",
        name="GoFullBitcoin",
        font="BricolageGrotesque-ExtraBold.ttf",
        ink="#1C1814",
        paper="#F5EFE6",
        brand="#F7931A",
        brand_on_dark="#F7931A",
        tile_bg="#1C1814",
        tile_ring="#F5EFE6",
        tile_fill="#F7931A",
        # The B of Bitcoin is the Bitcoin sign (U+20BF, Bricolage's own glyph), in orange.
        wordmark="GoFull\u20bfitcoin",
        accent=frozenset({6}),
    ),
    Site(
        key="crypto",
        app="gofullcrypto",
        name="GoFullCrypto",
        font="FamiljenGrotesk-Bold.ttf",
        ink="#0F1A17",
        paper="#EFF2EF",
        brand="#0B6B58",
        brand_on_dark="#5FD3B0",
        tile_bg="#0B6B58",
        tile_ring="#F8FAF8",
        tile_fill="#9FE6CE",
    ),
]


def outline_text(
    font_path: Path, text: str, cap_target: float, accent: frozenset[int] = frozenset()
) -> tuple[str, str, float, float]:
    """Return (base path d, accent path d, advance width, cap height) for text scaled so caps are cap_target tall.

    Characters whose index is in `accent` go to the second path so they can take another colour.
    """
    font = TTFont(font_path)
    glyph_set = font.getGlyphSet()
    cmap = font.getBestCmap()
    cap = getattr(font["OS/2"], "sCapHeight", 0) or font["head"].unitsPerEm * 0.7
    scale = cap_target / cap
    base_pen = SVGPathPen(glyph_set)
    accent_pen = SVGPathPen(glyph_set)
    x = 0.0
    kern = None
    prev = None
    if "GPOS" not in font and "kern" in font:
        kern = font["kern"].kernTables[0]
    for i, ch in enumerate(text):
        name = cmap[ord(ch)]
        if kern and prev:
            x += kern.kernTable.get((prev, name), 0)
        glyph = glyph_set[name]
        pen = accent_pen if i in accent else base_pen
        glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, x * scale, 0)))
        x += glyph.width
        prev = name
    return base_pen.getCommands(), accent_pen.getCommands(), x * scale, cap_target


def lockup(site: Site, ring: str, fill: str, text: str, accent: str | None = None) -> str:
    """Horizontal lockup: symbol (cap-height x 1.5) then the outlined wordmark.

    `accent` colours the site's accent characters (the orange Bitcoin B); it defaults to the fill colour.
    """
    cap = 100.0
    font = ROOT / "apps" / site.app / "src/og/fonts" / site.font
    d, d_accent, width, _ = outline_text(font, site.wordmark or site.name, cap, site.accent)
    mark = 168.0  # symbol box; ring outer diameter ~ 1.37 x cap height
    gap = 36.0
    k = mark / 256
    h = 200.0
    y_base = h / 2 + cap / 2
    tx = mark + gap
    total = tx + width + 4
    g = MASTER
    sym = (
        f'<g transform="translate(0 {n((h - mark) / 2)}) scale({n(k)})">'
        f'<path fill="{ring}" d="{ring_path(g)}"/><path fill="{fill}" d="{fill_path(g)}"/></g>'
    )
    word = f'<path fill="{text}" transform="translate({n(tx)} {n(y_base)})" d="{d}"/>'
    if d_accent:
        word += f'<path fill="{accent or fill}" transform="translate({n(tx)} {n(y_base)})" d="{d_accent}"/>'
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n(total)} {n(h)}" width="{n(total)}" height="{n(h)}">'
        f"{sym}{word}</svg>"
    )


def write(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content + "\n")
    print("wrote", path.relative_to(ROOT))


def main() -> int:
    for s in SITES:
        kit = ROOT / "docs/brand" / s.key
        app = ROOT / "apps" / s.app
        build = app / ".brand-build"

        write(kit / "symbol.svg", symbol(MASTER, s.ink, s.brand))
        write(kit / "symbol-reversed.svg", symbol(MASTER, s.paper, s.brand_on_dark))
        write(kit / "symbol-mono-black.svg", symbol(MASTER, "#000000", "#000000"))
        write(kit / "symbol-mono-white.svg", symbol(MASTER, "#FFFFFF", "#FFFFFF"))
        write(kit / "symbol-small.svg", symbol(SMALL, s.ink, s.brand))
        write(kit / "app-tile.svg", tile(MASTER, s.tile_bg, s.tile_ring, s.tile_fill, 0.72, 56))
        write(kit / "lockup.svg", lockup(s, s.ink, s.brand, s.ink))
        write(kit / "lockup-reversed.svg", lockup(s, s.paper, s.brand_on_dark, s.paper))
        write(kit / "lockup-mono-black.svg", lockup(s, "#000000", "#000000", "#000000", "#000000"))

        # Site files.
        write(app / "public/brand/mark.svg", tile(MASTER, s.tile_bg, s.tile_ring, s.tile_fill, 0.72, 56))
        write(app / "src/app/icon.svg", tile(SMALL, s.tile_bg, s.tile_ring, s.tile_fill, 0.8, 52))

        # Raster sources (rendered by render step).
        write(build / "icon-tile.svg", tile(MASTER, s.tile_bg, s.tile_ring, s.tile_fill, 0.72, 56))
        write(build / "icon-square.svg", tile(MASTER, s.tile_bg, s.tile_ring, s.tile_fill, 0.66, 0))
        write(build / "favicon.svg", tile(SMALL, s.tile_bg, s.tile_ring, s.tile_fill, 0.84, 44))
        write(build / "logo.svg", lockup(s, s.ink, s.brand, s.ink))
    return 0


if __name__ == "__main__":
    sys.exit(main())
