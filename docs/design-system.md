# Design system

Taken from the approved homepage (`design/homepage-approved-canvas.html`).
The tokens live in `apps/web/app/globals.css` (`@theme`). Change them only with
design approval.

## Fonts

| Use | Font |
|---|---|
| Body, navigation, buttons, card titles | DM Sans 400 / 500 / 600 / 700 |
| Hero heading and section headings | Newsreader 500 (serif) |

Section heading: Newsreader 500, `clamp(30px, 3vw, 44px)`, line-height 1.1,
letter-spacing -0.015em, one accent word in brand blue.
Eyebrow: small uppercase, letter-spacing 0.12em, brand blue (light blue on dark bands).

## Colours

| Token | Value | Used for |
|---|---|---|
| brand | #2563EB | buttons, links, heading accents |
| brand-dark | #1D4ED8 | hover |
| brand-light | #5B9BFF | accents on dark bands |
| navy | #0E1527 | diplomas band, headings on light |
| navy-card | #151E33 | cards on navy |
| ink-deep | #0A1020 | footer |
| ink | #111827 | main text |
| muted | #5B6478 | secondary text |
| surface | #F6F8FB | light grey sections |
| line | #E6EAF0 | hairlines |

## Layout

- Page container: max 1600px, side padding `clamp(24px, 5vw, 80px)` (same on every page).
  Narrowed from the canvas's 1160px at Saishree's request on 18 Dec 2026; set only in
  `apps/web/app/globals.css` (`container-site`).
- Section padding (most sections): `clamp(104px, 17vh, 200px)` top and bottom.
- Header + hero + trust bar fit one screen on every device.
- Card shadow: `0 8px 26px rgba(16,24,40,.07)`; buttons 7px radius; pills fully rounded.
