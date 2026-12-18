# Mayank Bhadauria · portfolio

A static site: plain HTML, CSS and JavaScript, with no build step and no framework. Hosted on GitHub Pages at https://mayankbhadauria08.github.io, with a copy on Cloudflare.

## Pages

| Path | Page |
|---|---|
| `index.html` | Home: hero, about, selected work, Flaberry, how I think, path, skills, contact |
| `typecraft/index.html` | TypeCraft case study |
| `flowersandcakes/index.html` | FlowersAndCakes.in case study |
| `404.html` | Shown for any address that doesn't exist |

Shared files live in `assets/`: `css/site.css`, `js/site.js`, self-hosted fonts in `fonts/`, WebP images in `img/`, share previews in `og/`, and the resume PDF.

## Cloudflare files

| File | What it does |
|---|---|
| `wrangler.jsonc` | Tells Cloudflare to serve this folder as a static site (no Worker code). `/typecraft` opens `typecraft/index.html`; unknown addresses get `404.html`. |
| `.assetsignore` | Repository files that are never published: this README, the config files and `.git`. |
| `_headers` | Headers on every response: asks search engines not to list any page or the resume PDF, adds basic security headers, and caches fonts and images. |

Every push to `main` deploys the site. In the Cloudflare dashboard the build needs no build command; the deploy command is the default `npx wrangler deploy`. If the Worker in the dashboard has a name other than `portfolio-mayank`, change `"name"` in `wrangler.jsonc` to match it.

If the project was set up as Cloudflare Pages instead: leave the build command empty and set the output directory to `/`. Pages skips `wrangler.jsonc` and still reads `_headers` and `404.html`.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Address

The site is live at https://mayankbhadauria08.github.io. GitHub Pages publishes the `main` branch from the repository root (Settings → Pages). The empty `.nojekyll` file tells GitHub to serve the files as they are, without running Jekyll.

Each page's `og:url` and `og:image` use this full address, so link previews work. If you add your own domain, change those lines to the new address.

GitHub Pages ignores `_headers`, `wrangler.jsonc` and `.assetsignore`; they only matter for the Cloudflare copy at https://portfolio-mayank.mayankbhadauria08.workers.dev. On GitHub Pages, the `noindex` tag in each page still asks search engines not to list the site, and `robots.txt` keeps crawlers away from the resume PDF, which can't carry that tag.

## Search engines

Every page carries `<meta name="robots" content="noindex">`, and on Cloudflare `_headers` also sends `X-Robots-Tag: noindex` with every file, so search engines are asked not to list the site. Remove both to allow listing.

## Content notes

- The resume PDF in `assets/` includes a phone number. The site itself shows only the email address.
- The Typing Coach screenshot uses sample practice data and is labelled "illustrative data" on the page.
- The AI image in the TypeCraft case study is labelled "AI-generated illustration".
- The city-tier table on the FlowersAndCakes.in page comes from pincode checks on the live store in December 2026.
