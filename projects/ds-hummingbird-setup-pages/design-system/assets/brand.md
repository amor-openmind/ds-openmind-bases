# Hummingbird brand rules

These rules say which brand file to use, how much room it needs and what is not allowed.
The brand has one colour of its own, the orange `#F5821F` inside `logo.svg`. Every other
colour comes from `tokens.css`.

## Files

| File | What it is | Use it for |
|---|---|---|
| `logo-mark.svg` | Square mark: the hummingbird symbol on an ink tile (`--om-ink`) | Page headers and any square slot on a light surface |
| `logo-mark-dark.svg` | Square mark on a `--hs-surface-2` tile with a `--hs-border-strong` edge (dark values) | Page headers and any square slot on a dark surface |
| `favicon.svg` | The square mark; its tile follows the browser theme | `<link rel="icon">` on every page |
| `logo.svg` | Wide lockup: symbol plus the wordmark with slogan | Wide slots on a light surface, at or above its minimum size |
| `logo-dark.svg` | Wide lockup for dark surfaces | Wide slots on a dark surface, at or above its minimum size |

The symbol in every file is the path data of the symbol in `logo.svg`, unchanged. No file
contains a redrawn bird.

## The unit x

All distances are given in **x**. One x is one eighth of the side of the square mark.
At the header size of 32 px, x is 4 px, which is the spacing unit `--hs-1`.

For the wide lockup, one x is one eighth of the lockup height.

## Clear space

- Square mark: keep at least **1x** free on every side. No text, line or control enters that space.
- Wide lockup: keep at least **2x** free on every side (a quarter of its height).
- The tile of the square mark already holds the padding around the symbol. Do not add a second box, border or background behind it.

## Minimum sizes

| File | Minimum | Reason |
|---|---|---|
| Square mark | 16 px side | Below this the wing and the beak merge. The favicon is the only use at 16 px. |
| Square mark in a page header | 32 px side | The header size on every product page. |
| Wide lockup | 180 px wide (74 px high) | Below this the slogan line is under 8 px high and cannot be read. |

When a slot is too small for the wide lockup, use the square mark and write the product
name as text beside it. Never shrink the wide lockup below its minimum.

## Header lockup

Product pages show the square mark at 32 px with two text lines beside it: the product
name and "powered by OPEN MIND". The distance between mark and text is `--hs-3` (3x).
The mark is decorative here because the product name stands next to it, so the image has
an empty `alt`. Both theme files have the same size, so the header height is the same in
both themes.

```html
<picture>
  <source srcset="logo-mark-dark.svg" media="(prefers-color-scheme: dark)">
  <img src="logo-mark.svg" width="32" height="32" alt="">
</picture>
```

Where the mark stands alone, with no product name beside it, give it
`alt="Hummingbird"`.

## Dark theme

The page follows `prefers-color-scheme`, and so does the brand image.

- Light surface (`--hs-bg`, `--hs-surface`, `--hs-surface-2` light values): `logo-mark.svg`, `logo.svg`.
- Dark surface (the same tokens, dark values): `logo-mark-dark.svg`, `logo-dark.svg`.

Measured contrast of the orange `#F5821F`:

| Background | Ratio |
|---|---|
| Ink tile `#0F1418` (light mark) | 7.1:1 |
| Dark tile `#182027` (dark mark) | 6.4:1 |
| Dark page `#0B0F12` | 7.4:1 |
| Dark surface `#12181D` | 6.9:1 |
| White `#FFFFFF` | 2.6:1 |
| Light page `#F7F8F9` | 2.4:1 |

The orange passes on every dark token, so `logo-dark.svg` keeps the one orange and the
artwork of `logo.svg`. The dark mark gets an edge in `--hs-border-strong` because its
tile is close to the dark surface in tone.

Known limit: on white the orange reaches only 2.6:1. This is why the square mark puts the
symbol on an ink tile, and why the wide lockup on a light surface must stay at or above
its minimum size and must never carry information that is not also written as text.

## Not allowed

- Stretching or squeezing any file. Always scale width and height together.
- Putting the wide lockup into a square box. Use the square mark there.
- Recolouring the symbol, the wordmark or the tile. Use the file made for the surface.
- Gradients, shadows, outlines or glows on the mark.
- Rotating, mirroring or cropping the symbol, or cutting it out of its tile.
- Placing `logo.svg` on a dark surface or `logo-dark.svg` on a light one.
- Using the orange for text or controls in the interface. The interface accent stays `--hs-accent`.
- Drawing a new bird or a new wordmark.
