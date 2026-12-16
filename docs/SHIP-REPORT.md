# Ship report (2026-12-16)

**Live URL:** https://aayush-1256.github.io/aurion-jewellry/
Pages is enabled (main branch, root, HTTPS enforced). The build was not waited for or checked.

## What was built
A one-page showcase site for Aurion fashion jewellery: eight pieces with WhatsApp enquiry links,
a 404 page, self-hosted fonts and SVG illustrations. Static HTML, CSS and a little JS; no build step.

## Security review headlines
From [security-review.md](security-review.md), done on local files before deployment:
- Fixed (Medium): missing Content-Security-Policy; placeholder `USERNAME` addresses and a placeholder
  Instagram handle that could have pointed to someone else.
- Fixed (Low): link `rel`, referrer policy, test page CSP, `.gitignore`.
- No secrets, third-party scripts or forms found.
- Residual: GitHub Pages cannot set security headers, so the site can be framed; `docs/`, `tests/`
  and `SECURITY.md` are public.

## Test result
- `node tests/smoke.mjs`: **pass** (17 files, first-screen check at 7 sizes).
- `node tests/smoke.mjs --release`: **fail**, 5 placeholder problems (below).

## Not ready for customers
- WhatsApp number `910000000000`, email `hello@example.com` and the Instagram link are placeholders.
- `USERNAME` remains in `robots.txt`, `sitemap.xml` and the commented tags in `index.html`.
- Product images are illustrations. See the [launch checklist](DEPLOY.md#before-launch).

## Change made at deploy
The repository is named `aurion-jewellry`, so the home link in `404.html` and the base path in
`tests/smoke.mjs` were changed to match. Other documents still say `aurion-jewellery`.
