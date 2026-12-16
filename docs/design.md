# Aurion Jewellery: One-Page Site Design (v2, first-screen fix)

## 1. Goals
- **Fix the owner's issue:** the first screen must show the whole pitch at once: brand, headline, one line
  of copy, the main buttons and the four categories. Today `.hero` is `min-height:92svh` plus the header,
  and the copy sits at the bottom over the artwork, so on most screens only the necklace shows.
- Keep the look the owner loves: ivory, near-black, champagne gold, Cormorant and Jost.
- Turn visits into enquiries in one tap (WhatsApp first). Fully static on GitHub Pages, relative URLs only.
- Stay honest: always say "artificial jewellery". No fake photos, reviews, prices or addresses.

**Out of scope:** cart, payments, accounts, CMS, analytics, extra pages, build step.

## 2. Stack, data and API
Hand-written HTML, one CSS file and under 1 KB of vanilla JS (reveal on scroll, footer year).
- **Data model:** none. Products are `<li class="card">` blocks in `index.html`.
- **API:** none. Links only: `https://wa.me/<number>?text=<product>`, `mailto:`, Instagram.

## 3. First screen spec (the core change)
Budget: **everything below fits in 375×667 (mobile) and 1366×768 (laptop) without scrolling.**
- **Header** has a fixed height token `--header-h` (4rem). Wordmark on the left, nav on the right.
  Under 48rem the header becomes two rows: centred wordmark, then all five links spread across one line (`--header-h` 6.25rem).
- **Hero** `height: calc(100svh - var(--header-h))`, clamped between 34rem and 52rem. It is a two-column grid at 48rem and up, based on width only (not orientation, so tall or narrowed desktop windows still split):
  - Left (5/12): label "Artificial jewellery", h1 "Adorned in Light", one sentence, two buttons
    ("Explore the Collection" solid gold, "Enquire on WhatsApp" outline), then a category index line:
    `Necklaces · Earrings · Bangles · Rings`. Each item is an anchor link. Copy is vertically centred.
  - Right (7/12): the hero artwork on ink, `object-fit: contain`, so the piece is never cropped and never fills
    the whole screen. The signature arc (§5) frames it.
- **Mobile (<48rem):** copy comes first, then the artwork as a band of `max-height: 34svh`.
  The h1 uses `clamp(2.6rem, 11vw, 6rem)`, so it is smaller than today.
- A small "Scroll" cue sits on the bottom edge: a gold hairline with a label. It is decorative only (`aria-hidden`).
- Remove the gradient overlay and `contain:size`. The text no longer sits on the image, so contrast is guaranteed.

## 4. Sections and content outline (varied layouts, not repeated card grids)
| # | Section | Layout | Content |
|---|---------|--------|---------|
| 1 | Header | One row | AURION wordmark; Collections, Pieces, Story, Care, Contact |
| 2 | Hero | Split, ink background | As in §3 |
| 3 | Collections | Numbered editorial index: large serif rows 01–04, each with a small thumbnail that appears on hover | Necklaces, Earrings, Bangles, Rings, each linking to its first piece |
| 4 | Signature Pieces | 4:5 grid, 1→2→4 columns; the first piece spans 2 columns on desktop | 8 pieces: name, material, "Price on request", "Enquire" |
| 5 | The Aurion Story | Full-width ink split, art left and text right, pull-quote in italic serif | Existing story copy |
| 6 | The Promise | Three columns with large gold numerals, no images | Finish, skin comfort, gift-ready (**owner to confirm**) |
| 7 | Care | Narrow single column on ivory, ordered list | Keep dry, perfume first, rest in the pouch |
| 8 | Contact | Centred on ink, with a large arc behind the heading | WhatsApp button, Instagram, email |
| 9 | Footer | Three short columns | Material disclosure, shipping/returns note, © year |

## 5. Art direction (CSS custom properties in `:root`)
**Type:** Cormorant Garamond 400/500 for display and Jost 300/400 for text, both self-hosted WOFF2 (already in `assets/fonts`).
```
--font-display: "Cormorant Garamond", Garamond, Georgia, serif;
--font-text: Jost, "Helvetica Neue", Arial, sans-serif;
--ivory:#F7F3EC; --ivory-2:#EFE8DC; --ink:#14110F; --ink-2:#1F1A16;
--gold:#B8975A;      /* rules, accents; text only on ink */
--gold-deep:#7A5F30; /* gold text on ivory, 5.4:1 */
--muted:#5E554C;     /* secondary text on ivory */
--space-1:.5rem; --space-2:1rem; --space-3:1.5rem; --space-4:2.5rem;
--space-5:4rem; --space-6:6.5rem; --space-7:10rem;
--pad: clamp(1.25rem, 5vw, 5rem); --header-h: 4rem; --measure: 36rem;
--ease: cubic-bezier(.2,.6,.2,1); --dur: .9s;
```
- **Signature element: "the Aurion arc".** A single 1px gold SVG arc, like a necklace's drape, drawn inline as
  `assets/img/arc.svg`. It frames the hero art, sits small above each h2 and large behind Contact.
  On load it draws itself once with `stroke-dashoffset` over 1.6s. Static when reduced motion is on.
- **Details:** square corners, uppercase labels tracked at .24em, gold hairline rules, italic serif for prices and quotes.
- **Hover/focus:** links get a gold underline that grows from the left. Buttons fill with gold. Card art scales to 1.04.
  Focus is a 2px outline in `currentColor` (gold on ink) with a 4px offset. Hover never hides any information.
- **Motion:** fade and rise 1.5rem on reveal, plus the arc draw. Nothing moves when `prefers-reduced-motion` is on.
  Without JS the `.js` class is never added, so all content shows as normal.

## 6. Photos later
- Every image sits in `.frame` with `aspect-ratio: 4/5`. To use a photo, swap the `src` to
  `assets/img/photos/<slug>.webp` (1200×1500 plus 600w in `srcset`) and update the `alt`. No CSS changes needed.
- Hero art: a 4:5 or 1:1 photo on a dark backdrop works with `object-fit: contain`. Keep the alt specific.
- Current SVGs stay as illustrations. The intro line already says images are illustrations.

## 7. File layout
```
index.html  404.html  .nojekyll  robots.txt  sitemap.xml
assets/css/styles.css        # tokens at top, then base, layout, sections, motion
assets/js/main.js            # reveal + year only
assets/img/*.svg             # hero, story, 8 products, arc, favicon, og
assets/img/photos/           # empty; drop owner photos here later
assets/fonts/*.woff2 + licences
docs/design.md
tests/smoke.mjs              # add: hero h1 + CTA within 667px at 375px width
```
Paths are always relative (`assets/...`). Keep the existing CSP (self only, no inline styles or scripts).

## 8. Accessibility (WCAG 2.2 AA)
- Landmarks, skip link, `lang="en"`, one h1, ordered headings.
- Contrast: ivory on ink 17:1; gold `#B8975A` on ink 6.8:1; use `--gold-deep` for gold text on ivory.
- Targets at least 44px. The sideways-scrolling mobile nav stays focusable and keeps a visible focus ring.
- "Enquire" links include the product name for screen readers. Decorative art and arcs use `alt=""` / `aria-hidden`.
- The layout stays readable at 200% zoom and 320px width. The hero clamp drops to auto height under 34rem tall.

## 9. Risks
| Risk | Mitigation |
|------|------------|
| Very short screens (landscape phones) still can't fit the hero | Under `max-height: 34rem`, hero height becomes auto and art hides; copy is still first |
| `svh` unsupported in old browsers | Fall back to `vh` declared first |
| Sideways nav might go unnoticed | Fade mask on its right edge; all sections are also linked from the hero index |
| Illustrations read as "fake photos" | Labelled as illustrations; replaced with photos via §6 |
| Placeholder contact details go live | Smoke test fails if `910000000000` or `example.com` remain at release |
| Buyers assume real gold or gems | "Artificial jewellery" in the hero label, title, materials and footer |

## 10. Placeholders (owner must supply)
WhatsApp number (`910000000000`), email (`hello@example.com`), Instagram handle, prices (shown as
"Price on request"), Promise claims, shipping/returns terms, live URL for canonical/OG/sitemap, product photos.
