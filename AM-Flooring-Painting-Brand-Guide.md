# AM Flooring Painting and More LLC — Brand Guide

**Tagline:** Quality Work. Reliable Service. Beautiful Results.
**Service area:** Las Vegas · North Las Vegas · Henderson · Boulder City

---

## 1. Logo

The mark pairs a simple house/roofline outline with a bold "AM" monogram, using a paint-roller stroke motif for the "M" legs. It's designed to read clearly at small sizes (embroidery, favicons) and large ones (van decals, signage).

**Lockup versions:**
- **Full lockup:** house icon + "AM" + "Flooring Painting" / "And More LLC" — use for headers, letterhead, business cards
- **Icon only:** house + "AM" mark alone — use for favicons, social profile photos, hat/cap embroidery
- **Wordmark only:** "AM Flooring Painting and More LLC" in Oswald — use where the icon is too small to read clearly

**Clear space:** Keep at least the height of the "A" in "AM" as empty margin around the logo on all sides.

**Don't:**
- Don't stretch or skew the mark
- Don't recolor the roller-stroke accent to anything outside the gold palette below
- Don't place the black/ink version on a dark background (use the reversed white version instead — see `.logo.on-dark` in the site CSS)

---

## 2. Color Palette

| Name | Hex | Use |
|---|---|---|
| Ink (primary dark) | `#17171A` | Headlines, nav, dark section backgrounds |
| Ink Soft | `#232327` | Card backgrounds on dark sections |
| Paper (primary light) | `#FAF8F4` | Page background, light text on dark |
| Paper Dim | `#F1EDE4` | Alternating section backgrounds |
| Gold (brand accent) | `#C08A34` | CTAs, icons, highlighted text, dividers |
| Gold Deep | `#8C6423` | Hover states, small accent text on light backgrounds |
| Gold Light | `#E3B866` | Accent text/icons on dark backgrounds |
| Slate (body text, muted) | `#6B6B66` | Paragraph text, captions |
| Line (hairline dividers) | `#E4E0D8` | Borders, table lines on light backgrounds |

**Usage rule of thumb:** Ink and Paper carry the brand's contrast; Gold is the *only* accent color and should be used sparingly — for a CTA button, an icon, or a highlighted word in a headline. Avoid introducing other accent colors (no blues, greens, reds) to keep the trade/craftsmanship feel consistent.

---

## 3. Typography

| Role | Typeface | Notes |
|---|---|---|
| Display / Headlines | **Oswald** (600–700 weight) | Condensed, uppercase, letter-spaced — used for all headings, nav, buttons, labels |
| Body copy | **Work Sans** (400–500 weight) | Paragraphs, form fields, longer descriptive text |

Both are free Google Fonts — already linked in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Work+Sans:wght@400;500;600&display=swap" rel="stylesheet">
```

**Headline style:** Uppercase, tight line-height (1.05–1.1), generous letter-spacing on small labels (eyebrows, nav, buttons) at `0.06em–0.22em`.

---

## 4. Voice & Messaging

**Tone:** Direct, trustworthy, no-nonsense — the voice of a crew that shows up on time and does the work right the first time. Avoid corporate or overly salesy language.

**Core pillars (used throughout the site and marketing materials):**
1. **Quality Work** — craftsmanship and attention to detail
2. **Reliable Service** — clear communication, shows up when promised
3. **Beautiful Results** — the finished product speaks for itself

**Messaging notes:**
- Lead with what the customer gets ("bring your vision to life"), not company jargon
- Always pair a big promise with a concrete way to act on it (a phone number or "Get a Free Estimate" button)
- Keep service lists specific and scannable: Flooring, Painting, Drywall & Handyman, Cabinets/Trim/Carpentry, Commercial — rather than vague terms like "home improvement solutions"

---

## 5. Applications

- **Apparel** (shirts, hats): icon-only or full lockup in Ink-on-white or Paper-on-black, as already produced
- **Vehicle decals:** full lockup + phone number, high contrast (white mark on the company van)
- **Website:** see `index.html` / `css/styles.css` in the project folder — this is the living reference implementation of the palette and type system above
- **Business cards / letterhead:** Ink background, Paper text, Gold accent line or icon — matches the dark "About" panel treatment on the site

---

*This guide reflects the brand as implemented in the current website build. If the logo is later finalized as a vector file (AI/EPS/SVG) from a designer, replace the inline SVG approximation in `index.html`/`css/styles.css` but keep the color and type system above intact for consistency.*
