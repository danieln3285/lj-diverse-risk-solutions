# LJ Diverse Risk Solutions — Design Theme & Typography Guide

This file records the 3-tone surface system, color tokens, font hierarchy, and established page patterns so all 7 pages stay cohesive, warm, and editorial as remaining pages (`industries.html`, `client-resources.html`, `contact.html`, and `get-a-quote.html`) are updated.

---

## 1. Three-Tone Surface System (Site-Wide Standard)

Every page uses a disciplined 3-tone rhythm—**Crisp White primary canvas + Warm Cream secondary accents + Deep Navy contrast anchor bands**:

| Tone | Hex / Token | Where to Use |
| --- | --- | --- |
| **1. Crisp White (Primary Page Canvas)** | `#FFFFFF` (`--color-bg-white`) | Default page background (`body`), shared top navigation header (with hairline bottom border `#DEDBD4`), top Hero / page-header sections on **all 7 pages**, and open primary content lists (such as the hairline-divided `01`–`06` coverage list on `insurance-solutions.html`). |
| **2. Warm Cream (Intentional Secondary Sections & Accents)** | `#FAF7F2` (`--color-bg-cream`) | Select secondary bands and tactile accents that add warmth without overtaking the page: the `"A better way to insure your business."` (`01`/`02`/`03`) band on `index.html` (separated from the white Hero by a crisp hairline), the `"Let’s get to know your business."` closing callout card on `about.html` (with thin left gold accent bar), the header `EN \| ES` toggle container, subtle row hover/tap highlights, pop-up modal surfaces, form panels, and the shared site footer. |
| **3. Deep Navy (High-Contrast Anchor Bands)** | `#162941` (`--color-navy`) | Full-width edge-to-edge editorial contrast bands: `"Our three pillars"` on `about.html`, the 2×2 / 4-column architectural Trust Band and closing CTA banner on `index.html`, and the `"Not sure where to start?"` band on `insurance-solutions.html`. |

---

## 2. Typography System (Strictly Upright — No Italics Anywhere)

### Strict No-Italics Rule
- **Every piece of text across the entire website must remain upright (`font-style: normal`).**
- Never load italic font axes (`ital`) from Google Fonts, and never italicize headlines, subheadings, quotes, descriptions, captions, or emphasis elements (`em`, `i`, `cite`, `blockquote`, `address`).

### Three-Font Hierarchy

| Role | Font Family | Weight | Style | Usage |
| --- | --- | --- | --- | --- |
| **Display Headlines & Editorial Numerals** | `Lora` (`--font-serif`) | `400` / `500` | Upright (`normal`) | Main page `<h1>` headlines, section titles (`"A better way to insure your business."`, `"Our three pillars"`, CTA banner & closing headlines), and warm-gold editorial numerals (`01`–`06`). |
| **Subheadings & Card / Item Titles** | `Fraunces` (`--font-subheading`) | `600` SemiBold | Upright (`normal`) | Bold mini-titles sitting above descriptions and grid items: Home 3-step titles & Trust Band titles, About Us pillar titles, Insurance Solutions coverage titles & modal titles, Industries card titles, and Client Resources row titles. |
| **Body Copy, Navigation & UI** | `DM Sans` (`--font-sans`) | `400` / `500` / `600` / `700` | Upright (`normal`) | Body paragraphs, navigation links, uppercase eyebrow labels (`700`), form labels/inputs, buttons, captions, and footer copy. |

### Google Fonts Import (All Pages)
```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Fraunces:opsz,wght@9..144,600&family=Lora:wght@400;500&display=swap" rel="stylesheet">
```
Includes full Latin + Latin-Extended Spanish character support (`á, é, í, ó, ú, ñ, ü, ¿, ¡`).

---

## 3. Color Palette Tokens

| Token | Hex | Usage |
| --- | --- | --- |
| `--color-navy` | `#162941` | Primary headlines, buttons, deep-navy editorial bands, dark text emphasis |
| `--color-navy-hover` | `#0e1d30` | Primary button hover state |
| `--color-bronze` | `#81603d` | Uppercase eyebrow labels (`NEW JERSEY COMMERCIAL INSURANCE`, `COMMERCIAL COVERAGE`), active nav underline, step icon strokes |
| `--color-accent` | `#a6815b` | Editorial numerals (`01`–`06`), thin `+` signs, accent `↗` arrows, left accent bars, subtle modal bullet dots |
| Light Gold on Navy | `#c9a77e` / `#d6b892` | High-contrast kickers, numerals, and primary CTA button fill (`#d6b892` with `#162941` text) on deep-navy surfaces |
| `--color-bg-white` | `#ffffff` | Primary page canvas, header, and open editorial lists |
| `--color-bg-cream` | `#faf7f2` | Secondary bands, closing callouts, pop-up modals, form panels, `EN \| ES` toggle, row hover tint, and footer |
| `--color-bg-cream-hover` | `#f2ede4` | Subtle active/pressed tint on warm cream surfaces |
| `--color-text-body` / `--color-text-muted` | `#4d5761` / `#68727c` | Body paragraphs and secondary muted copy on light surfaces (`rgba(246, 243, 237, 0.82)` on navy surfaces) |
| `--color-border` / `--color-border-input` | `#dedbd4` / `#d2c8b9` | Razor-thin hairlines, card outlines, and form borders |

---

## 4. Established Page & Section Patterns

- **Home (`index.html`)**:
  - **Hero (`.hero`)**: Crisp `#FFFFFF` canvas, bold uppercase warm-gold eyebrow (`NEW JERSEY COMMERCIAL INSURANCE`), upright `Lora` headline, sleek `40px` `"Get a quote →"` primary + transparent navy-outline `"Explore coverage"` buttons, rounded `hero-cover.jpg` with thin warm-gold border and muted left-aligned caption.
  - **3-Step Process Flow (`.process-section`)**: Warm cream `#FAF7F2` band separated from the white Hero by a crisp hairline, featuring `Lora` heading, warm-gold `01`–`03` numerals, minimalist line icons, gradient connecting rules, left accent bars, and `Fraunces` SemiBold subheadings.
  - **Trust Band (`.trust-band`)**: Edge-to-edge deep-navy `#162941` band with a 4-column desktop / 2×2 mobile hairline grid (no icons, no nested boxes), tiny uppercase warm-gold kickers, and upright `Fraunces` SemiBold white titles.
  - **CTA Banner (`.cta-banner`)**: Full-width deep-navy closing band with `Lora` white headline, warm-gold `"Get a quote"` button, and light outline tap-to-call button.

- **About Us (`about.html`)**:
  - **Intro (`.about-hero`)**: Crisp `#FFFFFF` canvas with generous top breathing room, upright `Lora` headline, two paragraphs, and advisor photo.
  - **Our Three Pillars (`.pillars-editorial`)**: Full-width deep-navy `#162941` editorial band with sticky `Lora` heading, gold `01`–`03` numerals, thin warm-gold horizontal dividers, crisp white `Fraunces` SemiBold titles, and soft cream body text.
  - **Closing Callout (`.about-closing`)**: Crisp `#FFFFFF` wrapper housing a warm cream `#FAF7F2` callout card with a `4px` left warm-gold accent bar and deep-navy `"Talk to an advisor"` button.

- **Insurance Solutions (`insurance-solutions.html`)**:
  - **Open Coverage Directory (`.solutions-editorial`)**: Crisp `#FFFFFF` canvas, bold uppercase `"COMMERCIAL COVERAGE"` eyebrow, upright `Lora` heading, crisp subtext, and open 2-column desktop / 1-column mobile hairline rows (`01`–`06`) with gold numbers, `Fraunces` SemiBold titles, muted descriptions, warm cream `#FAF7F2` hover highlight, and minimal thin `+` signs (no boxes, shadows, or icons).
  - **Editorial Pop-up Modals (`.detail-modal--editorial`)**: Warm cream `#FAF7F2` modal over a soft dark backdrop, hairline dividers, small gold number + `Fraunces` SemiBold title, 2–3 overview sentences, 3 concise real-world bullets with gold dots, clean `×` close button, and deep-navy `"Get a quote →"` CTA pre-selecting the coverage.
  - **Bottom Navy Band (`.solutions-cta-band`)**: Full-width deep-navy band with white `Lora` heading, light outline `"Talk to an advisor →"` button, and tappable phone link.

---

## 5. Shared Architecture & Bilingual Rules

- **Header & Footer**: Rendered from a single source of truth in `js/main.js` across all 7 pages (`Home | About Us | Insurance Solutions | Industries | Client Resources | Contact`, warm-cream `EN | ES` toggle, navy `Get a quote` button, mobile `<dialog>` drawer, and warm-cream `#FAF7F2` footer).
- **Translations**: Every visible string uses `data-i18n` (or `data-i18n-placeholder` / `data-i18n-alt` / `data-i18n-aria`) backed by `js/translations.js`, persisted via `localStorage` (`lj_lang`).
