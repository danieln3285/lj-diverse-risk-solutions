# LJ Diverse Risk Solutions

Static bilingual (English / Español) commercial insurance agency website for **LJ Diverse Risk Solutions** (`https://ljdiverserisksolutions.com`), built with plain HTML, CSS, and JavaScript—no frameworks or backend required.

## Pages

- `index.html` — Home
- `about.html` — About Us
- `insurance-solutions.html` — Insurance Solutions (with coverage overview pop-ups linking to pre-selected Quote requests)
- `industries.html` — Industries (with industry overview pop-ups linking to pre-selected Quote requests)
- `client-resources.html` — Client Resources (links pre-fill the Contact message topic in English or Español)
- `contact.html` — Contact Us (preview form)
- `get-a-quote.html` — Get a Quote (preview form with URL pre-selection for `?industry=` and `?coverage=`)

## Updating Branding & Connecting Live Forms

- **Logo**: Replace `images/logo.png` to update the header logo, footer logo, and favicon across all 7 pages at once. If removed, the site automatically falls back to clean text branding (`LJ Diverse Risk Solutions`).
- **Header & Footer**: Managed centrally in `js/main.js` so menu links, language toggle, phone, and email stay 100% consistent across all pages.
- **Translations**: Managed in `js/translations.js` (`EN` and `ES`, persisted via `localStorage`).
- **Live Form Submissions**: Both `contact.html` and `get-a-quote.html` currently run in preview mode. To connect **Formspree** or **Web3Forms**, follow the HTML comment right above each `<form>` tag and remove the `data-preview-form` attribute.