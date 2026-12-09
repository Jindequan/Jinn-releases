# Jinn — GitHub Pages site

This repository's `gh-pages` branch is the published site:

**https://jindequan.github.io/Jinn-releases/**

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Landing page (English by default, `中文 / EN` toggle) |
| `privacy.html` | Privacy Policy for the Jinn desktop app, including Google API Limited Use disclosure |
| `terms.html` | Terms of Service |
| `styles.css` | Shared dark theme for all pages |
| `site.js` | English/Chinese language toggle for the landing page |
| `assets/screenshots/` | Replaceable app screenshots (see below) |
| `assets/owl.webp` | Jinn mark |
| `assets/og-card.png` | Social preview image |
| `robots.txt`, `sitemap.xml` | Search indexing |
| `.nojekyll` | Serve files as-is; do not let Jekyll process the branch |

## Replacing screenshots

Overwrite these files with current app captures, keeping the same names and aspect ratio (1600 × 1000 PNG recommended). Do not include test data, debug labels, or placeholder content.

- `assets/screenshots/conversation.png` — hero image and conversation card
- `assets/screenshots/inbox.png` — inbox card
- `assets/screenshots/goals.png` — goals & rhythms card
- `assets/screenshots/partners.png` — partners card

After replacing them, run the site check and publish:

```sh
node scripts/check-site.mjs
git add -A
git commit -m "site: refresh screenshots"
git push origin gh-pages
```

## Local preview

```sh
python3 -m http.server 8080
# open http://localhost:8080/
```

## Publishing

There is no build step. The `gh-pages` branch is served directly by GitHub Pages. Commit and push the branch:

```sh
node scripts/check-site.mjs
./deploy.sh "site: update landing page"
# or: git add -A && git commit -m "..." && git push origin gh-pages
```

GitHub Pages usually rebuilds within one to two minutes. Because deployment is a plain push of this branch, every root-level file is preserved. Do not introduce a build step that recreates the directory from a template; that is the only realistic way a tracked `google*.html` file could be lost.

## Google Search Console verification

1. In Search Console, add a **URL-prefix** property: `https://jindequan.github.io/Jinn-releases/`.
2. Choose **HTML file** verification.
3. Put the downloaded file (for example `google1a2b3c4d5e6f7g8h.html`) in this directory, next to `index.html`.
4. Commit and push to `gh-pages`.
5. Open `https://jindequan.github.io/Jinn-releases/google1a2b3c4d5e6f7g8h.html` and confirm it returns the file contents.
6. Click **Verify** in Search Console.

Do not rename, move, or delete the verification file afterwards. `scripts/check-site.mjs` lists any `google*.html` files it finds, and `deploy.sh` only adds files (`git add -A`), so verification files are never removed by the deploy path.

## Google OAuth consent screen URLs

Use these exact pages when completing OAuth verification:

- **Application home page:** `https://jindequan.github.io/Jinn-releases/`
- **Privacy policy:** `https://jindequan.github.io/Jinn-releases/privacy.html`
- **Terms of service:** `https://jindequan.github.io/Jinn-releases/terms.html`

For the desktop app's loopback OAuth flow, an authorized domain is normally not required. If Google asks for one, note that `github.io` is shared hosting rather than a domain you own; a custom domain may be required in that case.

## Compliance checks

`node scripts/check-site.mjs` verifies:

- required pages and assets exist;
- no legacy studio branding or the retired domain remains;
- the Google API Limited Use sentence appears verbatim in `privacy.html`;
- every local asset referenced by the pages exists;
- the landing page keeps English as its default language;
- `google*.html` verification files are reported but never modified.
