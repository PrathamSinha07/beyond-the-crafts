<<<<<<< HEAD
# Beyond the Crafts

An editorial catalogue of six handmade Indian crafts, built as a responsive React app with a real, in-browser PDF brochure generator.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (the project has been tested at `http://localhost:5180`).

## Production build

```bash
npm run build
npm run preview
```

## The flow

1. **Catalogue** — browse six crafts, filter by category, and select any combination.
2. **Product detail** — full-screen story, gallery, keyboard navigation, and Escape to close.
3. **Review** — adjust the edit and see the live selection count.
4. **Personalise** — optionally add a name, phone number, and address.
5. **Vendor form** — edit the optional imprint in one place.
6. **Success** — download the generated PDF again or return home.

Selections and vendor details persist in `localStorage`.

## PDF brochure

The PDF is composed entirely in the browser with `jspdf` (loaded on demand):

- A4 portrait cover page
- One page per selected craft, with two images and all four story sections
- A closing page with the optional vendor imprint and craft index

The document has **N + 2 pages** for N selected crafts. No data or images leave the device.

## Images & credits

Photography is sourced from Wikimedia Commons and stored locally under `public/images/`. Attribution metadata lives in `src/data/credits.js` and is available in the app via the image credits dialog.

## Stack

React 18 · Vite 5 · Tailwind CSS 3 · lucide-react · jsPDF · Google Fonts (Playfair Display + Inter)
=======
# beyond-the-crafts
>>>>>>> e07e3350a033679fb0f68ce9c79f1e8371c5be6e
