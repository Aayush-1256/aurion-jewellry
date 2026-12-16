# Security review (2026-12-16)

Scope: all site files (HTML, CSS, JS, SVG, text files). Font binaries were not inspected.
Method: manual reading, pattern search, and headless Chrome on a local server. No live deployment
or scanner was tested.

## CSP verification
`index.html` (1440 and 375 px wide), `404.html` and the test page were screenshotted with and without
the CSP: identical, with no broken images and no CSP violations reported. Reduced motion was on, so
the scroll-reveal animation was not compared. Other browsers were not tested.

## Fixed
| Finding | Severity | Fix |
|---|---|---|
| No Content-Security-Policy | Medium | `<meta>` CSP on `index.html` and `404.html` (hash for the 404 inline style) |
| Placeholder `USERNAME.github.io` in canonical, Open Graph and JSON-LD could point to someone else's site | Medium | Canonical, `og:url`, `og:image` commented out; JSON-LD `url`/`logo` removed |
| Placeholder Instagram handle could be a stranger's account | Medium | Link now goes to instagram.com; `sameAs` removed |
| External links without `rel` | Low | Added `rel="noopener noreferrer"` |
| Published test page `tests/first-screen.html` had no CSP or referrer policy | Low | Added both |
| No referrer policy | Low | `strict-origin-when-cross-origin` |
| No `.gitignore` for secret files | Low | Added |

## Checked, no change needed
No secrets found. No third-party scripts, styles or fonts. No forms. No inline event handlers.
No `innerHTML`; `main.js` only sets the year and CSS classes. No scripts or external references in SVGs.
No `package.json`, so `npm audit` does not apply.

## Before launch
- Replace WhatsApp `910000000000` and `hello@example.com` with real business contacts.
- Set the real Instagram URL, and restore the commented tags and JSON-LD fields.
- Replace `USERNAME` in `sitemap.xml` and `robots.txt`.
- Check the `/aurion-jewellery/` link in `404.html` matches the repository name exactly.
- Enable private vulnerability reporting and "Enforce HTTPS" in repository settings.

## Residual risks
- `tests/` is published too. Its page only frames the site's own `index.html`; leave it out of the
  published files if you do not want it public.
- GitHub Pages cannot set custom headers: `frame-ancestors`, `X-Content-Type-Options` and
  `Permissions-Policy` are unavailable, and HSTS is not configurable. The site can be framed
  (clickjacking); impact is low as there are no logged-in actions.
- A meta CSP only covers content after the tag and does not apply to SVG files opened directly.
- Publishing from the branch root makes `docs/` (including this review) and `SECURITY.md` public.
- Contact details will be public and may be scraped or impersonated.
- Account takeover would allow defacement or swapped contact numbers: use 2FA and protect `main`.
