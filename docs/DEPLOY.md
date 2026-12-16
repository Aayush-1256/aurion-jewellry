# Deploy to GitHub Pages

The site is not deployed yet. The files are served as they are, with no build.

## Before launch

- [ ] Replace the WhatsApp number `910000000000` in `index.html` (all eleven links).
- [ ] Replace `hello@example.com` (link and visible text).
- [ ] Set the Instagram link, which now points to the Instagram home page.
- [ ] Replace the illustrations with product photos. Update alt text, and the "Images are illustrations" line.
- [ ] Confirm product names, materials, Promise, care, story, shipping and returns copy.
- [ ] Check the "Aurion" name and trademark.
- [ ] Replace `USERNAME` in `robots.txt` and `sitemap.xml`.
- [ ] In `index.html`, uncomment the canonical, `og:url` and `og:image` tags with the real address. `assets/img/og-image.png` (1200×630) is ready for `og:image`.
- [ ] If the repository is not named `aurion-jewellery`, change the home link in `404.html` and the addresses above.
- [ ] Run `node tests/smoke.mjs --release`. It fails while any placeholder (`910000000000`, `example.com`, `USERNAME`) remains. Check the Instagram link and the copy by hand.

## Publish

1. Create a GitHub repository named `aurion-jewellery`.
2. Push the project to the `main` branch.
3. In **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
4. The site should appear at `https://<username>.github.io/aurion-jewellery/`.

Publishing from the root makes the committed files public, including `docs/` (with the security review), `tests/` and `SECURITY.md`. Keep private notes and personal contact details out.

## After deploy

- Open the page on a phone and test every Enquire link.
- Visit a missing address to check the 404 page and its home link.
- Submit the sitemap in Google Search Console. On a project sub-path, crawlers ignore this `robots.txt`.
- Add the live URL to `README.md`.

## Custom domain

With a custom domain the site sits at the root, so change the `404.html` home link to `/` and update all absolute URLs.
