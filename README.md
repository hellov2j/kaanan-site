# Kaanan — concept villa site (React + three.js + Node)

Original concept site; layout and motion were inspired by the site in `../_source/PROJECT 3/AGASTI WEBSITE SCREEN RECOEDING.mp4`.

## Run
```
npm install
npm run dev        # Vite on :5173 (API proxied to :8787)
npm run build      # -> dist/
npm start          # Express: serves dist/ + POST /api/enquiry on :8787 (PORT env overrides)
npm test           # vitest: frame mapping + enquiry validation (17 tests)
```
Keep npm cache/temp on E: — `.npmrc` pins the cache; set `TEMP=E:/tmp` (C: is full).

## Routes
`/` home (80-frame three.js scroll film) · `/about` · `/projects` · `/villas/:slug` (west|east|north) · `/contact` · anything else = 404.

## Structure
- `src/lib/frames.js` pure scroll→frame + cover-crop maths (tested) · `src/lib/frameRenderer.js` three.js fullscreen quad
- `src/components/FrameHero.jsx` sticky 320vh track, createImageBitmap preload, img fallback (no WebGL / reduced motion)
- `src/content/*.js` all copy and image paths · `src/pages/*` routes · `server/` Express + validation
- `public/assets/rec/*.webp` **placeholder stills cropped from the recording** — regenerate with `../tools/crop-from-recording.sh` (boxes in `../tools/crops.txt`); replace with real renders before publishing.

## Before publishing
Brand (Kaanan), copy, logo, favicon and fonts are original or openly licensed (Fraunces, Plus Jakarta Sans: OFL).
Still from the reference: the hero frame film, the photos in public/assets/img, the line-art clips, and the stills cropped from the recording (public/assets/rec). Replace those with your own renders before publishing.
