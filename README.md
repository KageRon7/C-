# Yegane Natural — Single-Page Storefront

A mobile-first, single-page storefront built with React for **Yegane Natural**, a natural skincare and aromatherapy brand that sells through Instagram. There is no cart or checkout: every product card has an **"Order on WhatsApp"** button that opens a chat with a pre-filled message naming the product.

Built as a freelance project for a real client.

## Features

- Component-based single-page app with **React** and **lucide-react** icons
- A dynamic `wa.me` link per product, e.g.
  `https://wa.me/90XXXXXXXXXX?text=Merhaba, [Product name] isimli ürün hakkında bilgi almak ve sipariş vermek istiyorum.`
  (the message stays in Turkish because the customers are Turkish)
- One light, airy theme: off-white and cream background, charcoal text, amber-bottle and soft sage accents; Cormorant Garamond for headings and Figtree for body text
- Fonts embedded as data URIs with Turkish character support (latin-ext), so no CDN is needed
- Fully responsive: one column on mobile, a three-column grid on desktop
- The build output is **a single HTML file** that runs on any static host, with no server, framework or CDN

## Build

```bash
npm install
npm run build     # writes dist/index.html and dist/artifact.html
```

- `dist/index.html` — the self-contained site; open it directly in a browser
- `dist/artifact.html` — body-only version for hosts that add their own `<head>` and `<body>`

To download the fonts again: `npm run fonts` (regenerates `src/fonts.css`).

## Customising

| What | Where |
|---|---|
| WhatsApp number | `src/products.js` → `PHONE` (international format, `90...`) |
| Products, prices, descriptions | `src/products.js` → `products` array |
| Instagram account | `src/products.js` → `INSTAGRAM_URL`, `INSTAGRAM_HANDLE` |
| Colour palette | `src/styles.css` → CSS variables in `:root` |

After a change, run `npm run build` and republish `dist/index.html`.

## Next step: full e-commerce homepage

The brand is moving to the Ticimax e-commerce platform. The [`ticimax/`](ticimax/README.md) folder holds the homepage plan prepared for that move: a conversion-focused wireframe, a style guide and a modular Tailwind CSS skeleton.
