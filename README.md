# Bonsai Growth — Landing Page

Static marketing site for **Bonsai Growth** (non-dilutive financing for Canadian
startups). Plain HTML / CSS / JS — no build step, no dependencies, no framework.
Deploys to Vercel as a static site.

## Structure

```
index.html        Markup
styles.css        All styles — sage-green brand, light + dark themes, responsive
main.js           Theme toggle, sticky-nav shadow, FAQ accordion, mobile menu, scroll-reveal
assets/
  logo.png        Bonsai Growth wordmark (used in header + footer)
favicon.svg
robots.txt
sitemap.xml
```

## Local preview

No build step. Serve the folder with any static server:

```bash
python3 -m http.server 4321
# then open http://localhost:4321
```

## Deploy to Vercel

**Option A — Dashboard (recommended)**
1. This repo is already on GitHub at `github.com/RockyCheddar/bonsai`.
2. In Vercel: **Add New… → Project** → import the repo.
3. Framework preset: **Other**. Leave build command and output directory empty —
   Vercel auto-detects the root `index.html` and serves it statically.
4. **Deploy.**

**Option B — CLI**
```bash
npx vercel          # preview deploy
npx vercel --prod   # production deploy
```

No `vercel.json` is needed — a root-level `index.html` is served as a static site automatically.

## Things to know

- **Contact form** posts to Formspree (`formspree.io/f/xreokvpv`); submissions email
  wherever that Formspree form is configured. On success it redirects to
  `https://www.bonsaigrowth.ca#contact` — if the production domain changes, update the
  form's `_next` hidden field in `index.html`.
- **"Get Started"** buttons link to the Levr signup (`app.levr.ai`).
- **Fonts** load from the Fontshare CDN (Cabinet Grotesk + General Sans).
- The original single-file WordPress export and the `wp-*.php` files are preserved
  locally in `_wp-backup/`, which is git-ignored (it contains `wp-config.php`, which
  can hold secrets) and never deployed.
