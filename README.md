# FRead website

One-page site for FRead Inc., plus a page for the Needham High School chapter (`/needham/`).
Built with [Vite](https://vite.dev); no framework.

## Editing

- **Numbers, shelves, chapters, leaders, officers, partners:** `src/data.js`
- **Page text:** `index.html` (main page) and `needham/index.html`
- **Styles:** `src/styles.css` (shared) and `src/chapter.css` (Needham page)
- **Photos:** `public/img/` (WebP, with a `-640` copy for phones)

## Running locally

```sh
npm install
npm run dev       # live-reloading dev server
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). When the custom domain is added in the repo's
Pages settings, the build switches to serving from `/` automatically.
