# Jinn — site

Primary site (custom domain, Vercel):

**https://jinn.jindequan.top/**

Mirror (GitHub Pages, `gh-pages` branch):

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
| `.nojekyll` | Serve files as-is on GitHub Pages; do not let Jekyll process the branch |

## Replacing screenshots

Overwrite these files with current app captures, keeping the same names and aspect ratio (1600 × 1000 PNG recommended). Do not include test data, debug labels, or placeholder content.

- `assets/screenshots/conversation.png` — hero image and conversation card
- `assets/screenshots/inbox.png` — inbox card
- `assets/screenshots/goals.png` — goals & rhythms card
- `assets/screenshots/partners.png` — partners card

After replacing them, run the site check and publish both deployments (below).

## Local preview

```sh
python3 -m http.server 8080
# open http://localhost:8080/
```

## Deployments

### Primary: Vercel (`jinn.jindequan.top`)

The primary site is a static Vercel project named `jinn-site` under the `jindequans-projects` team. There is no build step; Vercel serves these files directly.

```sh
node scripts/check-site.mjs
# deploy the current directory to the linked project
vercel --prod --yes --archive=tgz --scope jindequans-projects
```

The Vercel project is linked from the local deployment directory (`/Users/devin/code/jinn-site-deploy` on this machine). Keep that directory in sync with this repository before deploying.

DNS for the subdomain (Aliyun / `dns1.hichina.com`):

- Type: `CNAME`
- Host: `jinn`
- Value: `99022dafcddc8dcb.vercel-dns-017.com`
- Or, if CNAME is not available: `A` → `76.76.21.21`

### Mirror: GitHub Pages (`gh-pages`)

There is no build step. The `gh-pages` branch is served directly by GitHub Pages. Commit and push the branch:

```sh
node scripts/check-site.mjs
./deploy.sh "site: update landing page"
# or: git add -A && git commit -m "..." && git push origin gh-pages
```

GitHub Pages usually rebuilds within one to two minutes. Because deployment is a plain push of this branch, every root-level file is preserved. Do not introduce a build step that recreates the directory from a template; that is the only realistic way a tracked `google*.html` file could be lost.

## Google Search Console verification

The verification file is `google3724b76a74796241.html` at the repository root. It is served by both deployments:

- `https://jinn.jindequan.top/google3724b76a74796241.html`
- `https://jindequan.github.io/Jinn-releases/google3724b76a74796241.html`

In Search Console:

1. Add a **URL-prefix** property for the primary site: `https://jinn.jindequan.top/`.
2. Choose **HTML file** verification and use the existing file above. No upload is needed; just verify.
3. Keep the GitHub Pages URL-prefix property `https://jindequan.github.io/Jinn-releases/` verified as a mirror if desired.

Do not rename, move, or delete the verification file. `scripts/check-site.mjs` lists any `google*.html` files it finds, and `deploy.sh` only adds files (`git add -A`), so verification files are never removed by the deploy path.

If Google OAuth insists on a root-domain (`jindequan.top`) Authorized domain, verify the domain property in Search Console under the Google account that owns it, then add the OAuth Google account as an **Owner** under Settings → Users and permissions. Domains do not need to be transferred between accounts.

## Google OAuth consent screen URLs

Use these exact pages when completing OAuth verification:

- **Application home page:** `https://jinn.jindequan.top/`
- **Privacy policy:** `https://jinn.jindequan.top/privacy.html`
- **Terms of service:** `https://jinn.jindequan.top/terms.html`

For the desktop app's loopback OAuth flow, an authorized domain is normally not required. If Google asks for one, use `jindequan.top` (not the `jinn.` subdomain) and make sure the OAuth account has Search Console ownership as described above.

## Compliance checks

`node scripts/check-site.mjs` verifies:

- required pages and assets exist;
- no legacy studio branding or the retired domain remains;
- the Google API Limited Use sentence appears verbatim in `privacy.html`;
- every local asset referenced by the pages exists;
- the landing page keeps English as its default language;
- `google*.html` verification files are reported but never modified.
