# YEGANENATURAL — Ticimax Homepage Architecture

Homepage architecture and code skeleton for **YEGANENATURAL**, a handmade natural cosmetics and aromatherapy brand, designed around conversion rate optimisation (CRO). Reference style: Rosece, Homemade Aromaterapi, Atölyeka — minimalist, organic, generous white space, a botanical feel. **No purple** in the palette.

## Files

| File | Contents |
|---|---|
| [`index.html`](index.html) | Modular homepage skeleton in Tailwind CSS (8 independent sections) |
| [`docs/wireframe-plani.md`](docs/wireframe-plani.md) | Section-by-section, CRO-focused UI/UX layout plan (in Turkish, for the client) |
| [`docs/stil-rehberi.md`](docs/stil-rehberi.md) | Colour palette (4 hex values), typography, component and imagery rules (in Turkish, for the client) |

## Preview

Open `index.html` in a browser; nothing else to install. Fonts load from Google Fonts and Tailwind from its Play CDN. Images are palette-coloured placeholders for now (`.ph` class); replace those `div`s with `<img>` tags once the real photos are ready.

## Ticimax integration map

Each section in `index.html` is separated by a large comment header (MODULE 1…8) and maps to a module in the Ticimax admin panel:

| # | Section (`id`) | Ticimax module |
|---|---|---|
| 1 | `#topbar` | Scrolling text / announcement module |
| 2 | `#header` | Header template + menu management (8 categories, defined one to one) |
| 3 | `#hero` | Full-width banner / slider module + trust strip (HTML area) |
| 4 | `#kategori-vitrini` | Category banner / showcase module (5 blocks, fixed order) |
| 5 | `#cok-satanlar` | Product showcase module, type "Best sellers", 10 products assigned by hand |
| 6 | `#parfum-sprey` | HTML / custom area module (İnşirah, Nevbahar, Dilfiruz, Akar sprays) |
| 7 | `#blog` | Blog module (latest 3 posts) |
| 8 | `#footer` | Footer template + newsletter module |

### Integration notes

- **CSS:** the custom rules in the `<style>` block (marquee, placeholders) can move to Ticimax's "Custom CSS" field.
- **Tailwind in production:** the Play CDN is for development and preview only. In production, either use one compiled CSS file (`npx tailwindcss -i input.css -o yegane.css --minify`, added to the Ticimax theme files) or convert the classes into the theme's own CSS.
- **Placeholder data:** product prices, star ratings and review counts are examples; they will come from Ticimax product data.
- **Image sizes:** hero 2400×1200, category 800×1000 (4:5), product 1000×1000 (1:1), signature collection 900×1200 (3:4), blog 1200×750 (16:10). All WebP, lazy-loaded except the hero.
