# Deploying the Kaanan site

This zip holds the full source **and** a ready-built copy in `dist/`.
Pick one of the three routes below.

> **Before a public launch:** the hero film (`public/assets/frames`), the photos
> (`public/assets/img`), the line-art clips (`public/assets/video`) and the stills in
> `public/assets/rec` are placeholders taken from a reference recording of another
> developer's website. Replace them with your own renders before you share the link
> publicly. Brand, copy, logo and fonts are original or openly licensed.

---

## A. Fastest: static hosting, no install (Netlify Drop)

1. Go to https://app.netlify.com/drop and sign in.
2. Drag the **`dist`** folder onto the page.
3. You get a live `https://<name>.netlify.app` link in about a minute.

Every page works, including direct links like `/about` (handled by `dist/_redirects`).
The contact form has no server here, so on submit it shows
"Could not send. Email us at …". Use route B if you need the form.

Also works the same way on Cloudflare Pages (upload `dist`).

## B. Full site with a working contact form (Render, free tier)

1. Put this folder in a GitHub repository.
2. On https://render.com choose **New → Blueprint** and pick the repository.
   `render.yaml` sets everything: `npm ci && npm run build`, then `npm start`.
3. Render gives you a `https://kaanan.onrender.com`-style link.

Enquiries are written to `server/data/enquiries.jsonl` on the server. On Render's free
tier that disk is wiped on each redeploy, so download or forward them if they matter.

## C. Vercel (static)

Import the repository on https://vercel.com. `vercel.json` sets the build and the
page rewrites. As with Netlify, the contact form needs route B.

---

## Run it yourself

Needs Node 18 or newer.

```
npm ci            # install exact dependency versions
npm run build     # builds dist/ (already included in this zip)
npm start         # serves the site + contact API on http://localhost:8787 (PORT env overrides)
```

Development: `npm run dev` (Vite on :5173, API proxied to :8787 — run `npm start` alongside).
Tests: `npm test` (17 tests).
