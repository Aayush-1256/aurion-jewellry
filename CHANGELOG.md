# Changelog

## Unreleased

### Documentation

- README lists the placeholders to fill in; architecture notes describe the first-screen layout.

### Changed (design v3: art-direction pass)

- Hero splits copy and necklace side by side from 48rem wide in any window shape. It used to need landscape orientation, so tall or narrowed desktop windows got the stacked phone layout. Buttons sit side by side when they fit. The necklace fades in at the top instead of being cut by a rule.
- Phone header: wordmark on top, all five links on a second row (Contact was cut off).
- Collections index: the descriptions now fill their own column on desktop and no longer overlap the letter tails. Thumbnails are always visible, replacing the stray dash.
- Section label arc now sits inline before the label. Section padding tightened.
- Hero and contact arcs draw fully again (fixed a Chrome dash bug). The draw animation is now a clip-path reveal.
- Featured pendant no longer shows a letterbox band.
- First-screen test also covers 768x1024 and 1440x2600.

### Changed (design v2: first screen)

- The first screen now shows the whole pitch: label, headline, one line of copy, both buttons and the four categories. The necklace sits beside the copy on laptops and below it on phones, instead of filling the screen.
- Hero height is sized to the screen (`100svh` minus the header, clamped). Landscape phones show copy only.
- The mobile nav stays on one line and scrolls sideways.
- The gold "Aurion arc" signature: drawn once around the hero piece, small above each heading, large behind Contact.
- Collections are now a numbered editorial index. Signature Pieces lead with a featured Celeste Pendant and end with a gift enquiry tile. Phones get compact product rows.
- Story has a pull quote; Promise uses large numerals; Care is a single narrow column; the footer has three columns.
- Restyled 404 page. Added `og-image.png` for social sharing.
- Smoke test: first-screen layout check (headless Chrome) and a `--release` placeholder check.

### Added

- One-page site: hero, collections, eight signature pieces, story, promise, care, contact and footer.
- WhatsApp enquiry link for each piece, plus general WhatsApp, Instagram and email contacts.
- SVG illustrations, favicon and social image.
- Self-hosted Cormorant Garamond and Jost fonts with licences.
- 404 page, `robots.txt`, `sitemap.xml` and `.nojekyll`.
- Content Security Policy, referrer policy and basic SEO metadata.
- Smoke test, security notes and project documentation.

### Known limitations

- Contact details and site addresses are placeholders.
- Products are shown as illustrations, not photographs.
- Not deployed.
