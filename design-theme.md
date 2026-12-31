# LJ Diverse Risk Solutions — Design Theme & Typography Guide

This file records the locked 3-tone surface system, color tokens, font hierarchy, button casing, and established page patterns across all 7 pages (`index.html`, `about.html`, `insurance-solutions.html`, `industries.html`, `client-resources.html`, `contact.html`, and `get-a-quote.html`).

---

## 1. Three-Tone Surface System (Site-Wide Standard)

Every page uses a disciplined 3-tone rhythm—**Crisp White primary canvas + Warm Cream secondary accents + Deep Navy contrast anchor bands**:

| Tone | Hex / Token | Where to Use |
| --- | --- | --- |
| **1. Crisp White (Primary Page Canvas)** | `#FFFFFF` (`--color-bg-white`) | Default page background (`body`), shared top navigation header (with hairline bottom border `#DEDBD4`), top Hero / page-header sections on **all 7 pages**, and open hairline-divided editorial lists (`insurance-solutions.html`, `industries.html`, `client-resources.html`, `contact.html`, `get-a-quote.html`). |
| **2. Warm Cream (Intentional Secondary Sections & Accents)** | `#FAF7F2` (`--color-bg-cream`) | Select secondary bands and tactile surfaces that add warmth without overtaking the page: `"A better way to insure your business."` (`01`–`03`) on `index.html`, `"The independent difference."` comparison on `about.html`, `"Common questions."` on `insurance-solutions.html`, `"Everyday policy basics."` on `client-resources.html`, inline expanded `<details>` dropdown panels (on `insurance-solutions.html`, `industries.html`, and `client-resources.html`), Warm Cream form panels with `3px` top warm-gold accent bars (on `contact.html` and `get-a-quote.html`), the header `EN \| ES` toggle container, subtle row hover/tap highlights, and the shared site footer. |
| **3. Deep Navy (High-Contrast Anchor Bands)** | `#162941` (`--color-navy`) | Full-width edge-to-edge editorial contrast bands: the Trust Band and closing CTA banner on `index.html`, `"Our three pillars"` on `about.html`, and the closing CTA banners on `insurance-solutions.html`, `industries.html`, `client-resources.html`, `contact.html`, and `get-a-quote.html`. `main` uses `display: flex; flex-direction: column;` with `margin-top: auto;` on `main > .cta-banner:last-child` so closing navy bands always sit flush against the Warm Cream footer on tall viewports with zero white-space gap underneath. |

---

## 2. Typography System (Strictly Upright — No Italics Anywhere)

### Strict No-Italics Rule
- **Every piece of text across the entire website must remain upright (`font-style: normal`).**
- Never load italic font axes (`ital`) from Google Fonts, and never italicize headlines, subheadings, quotes, descriptions, captions, helper notes, or emphasis elements (`em`, `i`, `cite`, `blockquote`, `address`).

### Three-Font Hierarchy

| Role | Font Family | Weight | Style | Usage |
| --- | --- | --- | --- | --- |
| **Display Headlines & Editorial Numerals** | `Lora` (`--font-serif`) | `400` / `500` | Upright (`normal`) | Main page `<h1>` headlines, section titles (`"A better way to insure your business."`, `"Our three pillars"`, `"Common questions."`, `"Everyday policy basics."`, CTA banner & closing headlines), and warm-gold editorial numerals (`01`–`06`). |
| **Subheadings & Card / Item Titles** | `Fraunces` (`--font-subheading`) | `600` SemiBold | Upright (`normal`) | Bold mini-titles sitting above descriptions and list items: Home 3-step & Trust Band titles, About Us pillar titles, Insurance Solutions coverage row & FAQ titles, Industries card titles, Client Resources action row & basics titles, Contact directory values, and Get a Quote `01`/`02` form section titles. |
| **Body Copy, Navigation & UI** | `DM Sans` (`--font-sans`) | `400` / `500` / `600` / `700` | Upright (`normal`) | Body paragraphs, navigation links, uppercase eyebrow labels (`700`), form labels/inputs/pills, buttons, captions, and footer copy. |

### Google Fonts Import (All Pages)
```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Fraunces:opsz,wght@9..144,600&family=Lora:wght@400;500&display=swap" rel="stylesheet">
```
Includes full Latin + Latin-Extended Spanish character support (`á, é, í, ó, ú, ñ, ü, ¿, ¡`).

---

## 3. Color Palette Tokens

| Token | Hex | Usage |
| --- | --- | --- |
| `--color-navy` | `#162941` | Primary headlines, primary buttons, active selector/checkbox pills, deep-navy editorial bands, dark text emphasis |
| `--color-navy-hover` | `#0e1d30` | Primary button and active pill hover state |
| `--color-bronze` | `#81603d` | Uppercase eyebrow labels (`NEW JERSEY COMMERCIAL INSURANCE`, `COMMERCIAL COVERAGE`, `WHO WE SERVE`, `CLIENT RESOURCES`, `CONTACT US`, `GET A QUOTE`, `GOOD TO KNOW`), active nav underline, step icon strokes |
| `--color-accent` | `#a6815b` | Editorial numerals (`01`–`06`), thin `+` / `−` toggle strokes, top/left accent bars, subtle bullet dots, photo frame border tint (`rgba(166, 129, 91, 0.42)`) |
| Light Gold on Navy | `#c9a77e` / `#d6b892` | High-contrast kickers, numerals, and primary CTA button fill (`#d6b892` with `#162941` text) on deep-navy surfaces |
| `--color-bg-white` | `#ffffff` | Primary page canvas, header, inactive form pills, and open editorial lists |
| `--color-bg-cream` | `#faf7f2` | Secondary bands, inline expanded `<details>` panels, form panels, `EN \| ES` toggle, row hover tint, and footer |
| `--color-bg-cream-hover` | `#f2ede4` | Subtle active/pressed tint on warm cream surfaces |
| `--color-text-body` / `--color-text-muted` | `#4d5761` / `#68727c` | Body paragraphs and secondary muted copy on light surfaces (`rgba(246, 243, 237, 0.84)` on navy surfaces) |
| `--color-border` / `--color-border-input` | `#dedbd4` / `#d2c8b9` | Razor-thin hairlines, card outlines, inactive pill outlines, and form borders |

---

## 4. Standardized CTA Button Casing (Site-Wide)

- **English:** Every quote CTA button, nav button, drawer button, and footer link uses Title Case **`Get a Quote`** (or **`Get a Quote →`**); the Home hero secondary button uses **`Explore Coverage`**.
- **Spanish:** Every quote CTA button uses **`Solicitar Cotización`** (or **`Solicitar Cotización →`**); the Home hero secondary button uses **`Explorar Coberturas`**; the compact header/drawer/footer nav button uses **`Cotizar ahora`**. Normal body sentences keep standard sentence casing in both languages.

---

## 5. Locked Page & Section Patterns (All 7 Pages)

- **Home (`index.html`)**:
  - **Hero (`.hero`)**: Crisp `#FFFFFF` canvas, bold uppercase warm-gold eyebrow (`NEW JERSEY COMMERCIAL INSURANCE`), upright `Lora` headline, sleek `40px` `"Get a Quote →"` primary + transparent navy-outline `"Explore Coverage"` buttons, rounded `hero-cover.jpg` with thin warm-gold border and muted left-aligned caption.
  - **Trust Band (`.trust-band`)**: Edge-to-edge deep-navy `#162941` band with a 4-column desktop / 2×2 mobile hairline grid (no icons, no nested boxes), uppercase warm-gold kickers, and upright `Fraunces` SemiBold white titles.
  - **3-Step Process Flow (`.process-section`)**: Warm cream `#FAF7F2` band with `Lora` heading, warm-gold `01`–`03` numerals, minimalist line icons, gradient connecting rules, left accent bars, and `Fraunces` SemiBold subheadings.
  - **What We Help Protect (`.protect-section`)**: Crisp `#FFFFFF` 2-column hairline overview linking to `insurance-solutions.html` and `industries.html`.
  - **Closing CTA Banner (`.cta-banner`)**: Full-width deep-navy band flush against the footer with `Lora` white headline, warm-gold `"Get a Quote"` button, and light-outline `(201) 325-1786` tap-to-call button.

- **About Us (`about.html`)**:
  - **Intro (`.about-hero`)**: Crisp `#FFFFFF` canvas, upright `Lora` headline, two paragraphs, and advisor photo (`images/about-advisor.jpg`).
  - **Our Three Pillars (`.pillars-editorial`)**: Full-width deep-navy `#162941` band with sticky `Lora` heading, gold `01`–`03` numerals, thin warm-gold dividers, crisp white `Fraunces` SemiBold titles, and soft cream body text.
  - **The Independent Difference (`.diff-section`)**: Warm cream `#FAF7F2` hairline typographic comparison table (`Typical one-carrier agency` vs. `LJ Diverse Risk Solutions`).
  - **Closing Callout (`.about-closing`)**: Crisp `#FFFFFF` wrapper housing a card with a `4px` left warm-gold accent bar, `"Talk to an advisor"` button, and direct phone link.

- **Insurance Solutions (`insurance-solutions.html`)**:
  - **Open Coverage Directory (`.solutions-editorial`)**: Crisp `#FFFFFF` 2-column desktop split (`~36%` sticky left intro with `COMMERCIAL COVERAGE` eyebrow, upright `Lora` headline, subtext, and helper line; `~64%` right vertical hairline stack of rows `01`–`06`), collapsing to a single column below `920px`.
  - **Inline Exclusive Dropdowns (`<details name="coverage-accordion">`)**: No pop-up modals. Clicking a row expands a Warm Cream (`#FAF7F2`) panel with hairline top border (`#dedbd4`), plain-English overview paragraph, 3 hairline-divided bullets with warm-gold dots, and a deep-navy `"Get a Quote →"` button linking to `get-a-quote.html?coverage=<id>`. Thin warm-gold `+` transitions to `−`; opening one row closes any other open row.
  - **Common Questions (`.solutions-faq`)**: Warm cream `#FAF7F2` 2-column architectural split (`GOOD TO KNOW` / `"Common questions."`).
  - **Closing Navy Band (`.cta-banner`)**: Flush deep-navy band (`"Not sure where to start?"`) with warm-gold `"Talk to an advisor"` and light-outline `(201) 325-1786` buttons.

- **Industries (`industries.html`)**:
  - **Header & Inline Accordion Grid (`.industries-section`)**: Crisp `#FFFFFF` canvas, `WHO WE SERVE` eyebrow, upright `Lora` heading, and 3-column desktop / 2-column tablet / 1-column mobile grid (`align-items: start` so expanding one card never stretches its neighbors).
  - **Inline Exclusive Dropdown Cards (`<details name="industry-accordion">`)**: No pop-up modals. Razor-thin `1px solid #dedbd4` borders, zero drop shadows, `2:1` industry photos, leveled collapsed title bars (`min-height: 78px` on desktop `>= 920px`, upright `Fraunces` SemiBold titles, thin warm-gold `+` / `−` icon), and Warm Cream (`#FAF7F2`) expanded panels showing only the industry description and deep-navy `"Get a Quote"` button linking to `get-a-quote.html?industry=<id>`.
  - **Closing Navy Band (`.cta-banner`)**: Flush deep-navy band (`"Don’t see your industry listed?"`) with warm-gold `"Get a Quote"` and light-outline `(201) 325-1786` buttons.

- **Client Resources (`client-resources.html`)**:
  - **Band 1 — Open Action Guides (`.resources-editorial`)**: Crisp `#FFFFFF` canvas (`CLIENT RESOURCES` / `"How can we help?"`) with 3 open hairline-divided exclusive `<details name="resource-accordion">` rows (`01` Request a certificate of insurance, `02` Report a claim, `03` Request a policy change), Warm Cream expanded panels with warm-gold bullet dots, and direct action CTAs linking to `contact.html?topic=coi`, `tel:+12013251786` + `contact.html?topic=claim`, and `contact.html?topic=policy-change`.
  - **Band 2 — Everyday Policy Basics (`.solutions-faq`)**: Warm cream `#FAF7F2` 2-column split (`GOOD TO KNOW` / `"Everyday policy basics."`) with 3 hairline-divided plain-English basics (`COI terms in plain English`, `Annual renewal and audit prep`, `Keeping subcontractor COIs on file`).
  - **Band 3 — Closing Navy Band (`.cta-banner`)**: Flush deep-navy band (`"Need help on a job site today?"`) with warm-gold `(201) 325-1786` tap-to-call button and light-outline `"Email our team"` button.

- **Contact (`contact.html`)**:
  - **Main White Split (`.contact-section`)**: Left column has `CONTACT US` eyebrow, upright `Lora` headline, hairline-divided 3-row contact directory (`CALL DIRECT`, `EMAIL`, `SERVING NEW JERSEY` with upright `Fraunces` SemiBold values and muted notes), and desktop-only `16:10` warm-gold framed photo (`images/contact-desk.jpg`, hidden `< 920px` so mobile users reach the form immediately).
  - **Warm Cream Form Panel (`.form-panel--contact`)**: `1px solid #dedbd4` border, `3px` top warm-gold (`#a6815b`) accent bar, zero drop shadows. Features 4 `"What can we help with?"` hairline selector pills (`General question`, `Request a COI`, `Policy change`, `Claim guidance` — 2×2 on mobile, flex-wrap on desktop; active = `#162941` fill / white text; inactive = `#FFFFFF` / `#d2c8b9` border) synced to `<input type="hidden" name="request_type">`, auto-selected via `?topic=` URL params, with a left-gold-bordered dynamic helper note and dynamic textarea placeholder that translate live on `EN | ES` toggle.
  - **Closing Navy Band (`.cta-banner--compact`)**: Flush deep-navy strip (`"Looking for a new policy quote?"`) with warm-gold `"Get a Quote →"` and light-outline `(201) 325-1786` buttons.

- **Get a Quote (`get-a-quote.html`)**:
  - **Main White Split (`.contact-section`)**: Cohesive sister page to `contact.html`. Left column has `GET A QUOTE` eyebrow, upright `Lora` headline, hairline-divided 3-row `WHAT TO EXPECT` list (`01 DIRECT REVIEW`, `02 MULTIPLE CARRIERS`, `03 CLEAR OPTIONS`), and desktop-only `16:10` warm-gold framed photo (`images/quote-contractor.jpg`, hidden `< 920px`).
  - **Warm Cream Form Panel (`.form-panel--contact`)**: Same `1px solid #dedbd4` border + `3px` top warm-gold bar, divided by a hairline into two numbered sub-sections (`01 Your contact info` and `02 Your business and coverage` with upright `Lora` numerals + `Fraunces` SemiBold mini-titles). Preserves `?industry=` dropdown pre-selection and uses 7 multi-select hairline pill checkboxes (`name="coverage[]"`, 2-column grid on mobile / wrap on desktop) auto-checked via `?coverage=` URL params from `insurance-solutions.html`.
  - **Closing Navy Band (`.cta-banner--compact`)**: Flush deep-navy strip (`"Prefer to talk through your quote?"`) with warm-gold `(201) 325-1786` tap-to-call button and light-outline `"Already a client? Client Resources →"` button.

---

## 6. Shared Architecture & Bilingual Rules

- **Header & Footer**: Rendered from a single source of truth in `js/main.js` across all 7 pages (`Home | About Us | Insurance Solutions | Industries | Client Resources | Contact`, warm-cream `EN | ES` toggle, navy `Get a Quote` button, mobile `<dialog>` drawer, and warm-cream `#FAF7F2` footer).
- **Relative Paths**: All internal links, CSS/JS references, and image paths use strict relative paths with no leading slashes (`css/styles.css`, `js/main.js`, `images/...`, `about.html`) for GitHub Pages compatibility.
- **Exclusive Accordions**: All inline dropdown pages (`insurance-solutions.html`, `industries.html`, `client-resources.html`) use native `<details name="...">` with the `initExclusiveAccordions()` fallback in `js/main.js`.
- **Translations**: Every visible string, placeholder, alt text, ARIA label, and dynamic topic note uses `data-i18n*` backed by `js/translations.js`, persisted via `localStorage` (`lj_lang`).
