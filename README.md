# Aurion Jewellery

A one-page showcase site for Aurion, an artificial (fashion) jewellery brand, styled to feel like a luxury label. Visitors browse eight pieces and enquire on WhatsApp. There is no cart, payment or account system.

**Live URL:** not deployed yet.

**Not ready to launch:** the contact details, addresses and images are placeholders. See the [launch checklist](docs/DEPLOY.md#before-launch).

## Placeholders to fill in

| What | Current value |
|------|---------------|
| WhatsApp number (11 links) | `910000000000` |
| Email | `hello@example.com` |
| Instagram link | `https://www.instagram.com/` (no handle) |
| Prices | "Price on request" (fine to keep if intended) |
| Promise claims, shipping and returns terms | draft copy, to confirm |
| Live address (canonical, Open Graph, `robots.txt`, `sitemap.xml`) | `USERNAME`, tags commented out |
| Product photos | SVG illustrations |

## Run locally

There is no build step and nothing to install. From the project folder:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

A smoke test is in `tests/smoke.mjs` (run with `node tests/smoke.mjs`). If Google Chrome is installed it also checks that the hero pitch fits the first screen at phone and laptop sizes (`tests/first-screen.html`). Add `--release` before launch to fail on leftover placeholders.

## Structure

```
index.html            the whole page, including all product content
404.html              not-found page
assets/css/styles.css styles
assets/js/main.js     small progressive enhancement script
assets/img/           SVG illustrations, the arc motif, favicon, social image (SVG + PNG)
assets/img/photos/    drop product photos here (see its README)
assets/fonts/         self-hosted Cormorant Garamond and Jost, with licences
robots.txt            crawler rules (placeholder address)
sitemap.xml           sitemap (placeholder address)
.nojekyll             tells GitHub Pages to skip Jekyll
tests/smoke.mjs       smoke test
tests/first-screen.*  first-screen layout check used by the smoke test
docs/, SECURITY.md    design, architecture, deploy, security notes
```

## Editing products

Each product is a `<li class="card">` in the "Signature Pieces" section of `index.html`. When you rename or replace one, update its `id`, image, alt text, WhatsApp message and screen-reader text. Four of these `id`s are also linked from the hero category links and the Collections index.

## More

- [Architecture](docs/ARCHITECTURE.md)
- [Deploy](docs/DEPLOY.md)
- [Design](docs/design.md)
- [Changelog](CHANGELOG.md)
