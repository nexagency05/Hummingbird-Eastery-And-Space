# Hummingbird Eatery & Space — Website

A premium, multipage family‑dining website for **Hummingbird Eatery & Space** (Bandung, Indonesia).
Built to feel like *“a beautiful home away from home.”*

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide Icons.

---

## Getting started

```bash
npm install          # install dependencies
npm run assets       # process the real photos + logo into /public (run once, or after adding images)
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run lint         # eslint
```

> `npm run assets` reads the source photos in `Room/`, the logo in `Logo and Font (Brand)/`,
> and the menu PDF in `Menu/`, then generates web‑ready images, the favicon set, the logo
> badge and the Open Graph image into `public/`, plus an image manifest used by the app.

---

## Pages

| Route          | Description                                                            |
| -------------- | --------------------------------------------------------------------- |
| `/`            | Home — hero, signatures, family dining, playground, why‑families, gallery, reviews, Instagram, CTA |
| `/about`       | Story, philosophy, family‑first, homey atmosphere, Bandung heritage    |
| `/menu`        | Full digital menu with live **search** + **category filters**          |
| `/gallery`     | Masonry gallery with category tabs + accessible **lightbox**           |
| `/playground`  | Kids’ playground & family facilities                                    |
| `/reservation` | Reservation form → opens **WhatsApp** with a pre‑filled message        |
| `/contact`     | Google Map, address, hours, WhatsApp, socials, directions              |

SEO routes: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, plus per‑page metadata,
Open Graph, and **Restaurant / LocalBusiness JSON‑LD** with the real aggregate rating.

---

## Project structure

```
src/
  app/            # routes, layout, metadata, sitemap/robots/manifest, icons
  components/
    layout/       # Header (sticky + mobile menu), Footer
    sections/     # Home + shared sections (Hero, Reviews, VisitCTA, …)
    menu/         # MenuExplorer (search/filter)
    gallery/      # GalleryGrid (masonry + lightbox)
    reservation/  # ReservationForm (WhatsApp)
    ui/           # Reusable primitives (Button, Section, SectionHeading, Reveal, …)
  data/           # site (NAP/links/hours), menu, gallery, reviews, nav  ← edit content here
  lib/            # utils, image accessor, JSON‑LD schema, fonts
scripts/
  process-assets.mjs   # one‑shot asset pipeline
```

All editable business content lives in **`src/data/`**.

---

## ⚠️ Before you launch — replace these

1. **Production domain** — `src/data/site.ts` → `site.url`
   (drives canonical tags, sitemap, Open Graph, JSON‑LD).
2. **Review quotes** — `src/data/reviews.ts`
   The **aggregate rating (4.7★, 10,149 reviews) and the Tripadvisor figures are real** and verified.
   The individual review *quotes* are representative placeholders — replace them with real,
   attributed Google reviews (copy verbatim or wire up the Google Places API).
3. **Playground photos** — the assets folder did **not** include dedicated playground photography,
   so `/playground` uses the real garden / family / space photos. Drop genuine playground photos
   into `public/images/` and update the slugs in `src/app/playground/page.tsx` (see the comment there)
   and `src/data/gallery.ts` for an even stronger page.
4. **Menu prices** — transcribed from the supplied PDF. A few items on multi‑column PDF pages were
   ambiguous; a disclaimer is shown on the menu. Please sanity‑check prices in `src/data/menu.ts`.

Everything else (address, hours, phone/WhatsApp, socials, GoFood/GrabFood, map) is wired to the
real, verified business details.

---

## Notes

- **Language:** the site UI is in **Indonesian** (`<html lang="id">`). The menu **dish names,
  descriptions, prices and category names are kept verbatim from the source menu** (mostly English
  food names); only the menu's marketing blurbs, tag labels and price note are localized. Review
  quotes are Indonesian placeholder samples — replace with real Google reviews (see above).
- **Accessibility:** semantic headings, skip link, keyboard‑navigable menu & lightbox, ARIA labels,
  alt text on every image, `prefers-reduced-motion` respected.
- **Performance:** static pre‑rendering, `next/image` (AVIF/WebP, correct dimensions → no layout shift),
  `next/font` (self‑hosted), priority hero image, lazy below‑the‑fold.
- The Google Map is a no‑API‑key embed; it renders in a normal browser (some sandboxes block 3rd‑party iframes).
