# Architecture

A static site in hand-written HTML, CSS and vanilla JavaScript. It has no framework, dependencies, build step, server code, database or API.

## Page

`index.html`, in order:

1. Header: wordmark and anchor links (Collections, Pieces, Story, Care, Contact)
2. Hero: label, headline, one line of copy, two buttons, four category links, necklace artwork
3. Collections (`#collections`): numbered index of Necklaces, Earrings, Bangles, Rings
4. Signature Pieces (`#pieces`): eight cards, all "Price on request"
5. Story (`#story`)
6. The Promise
7. Care (`#care`)
8. Contact (`#contact`)
9. Footer: material disclosure, shipping and returns note

## First screen

The hero is sized so the whole pitch shows without scrolling. The targets are 375×667 and 1366×768. From 48rem wide, copy and artwork sit side by side; below that, the artwork follows the copy. On very short screens the artwork is hidden. Details are in [design.md §3](design.md), and later changes are in the [changelog](../CHANGELOG.md). Where they differ (for example the phone nav, now two rows without sideways scrolling), the changelog is newer.

## Behaviour

- Content is written directly into the HTML.
- Category links and Collections rows jump to one card of that type. They do not filter the list.
- Enquiries are plain links: `https://wa.me/<number>?text=<message>`, plus Instagram and `mailto:`.
- `assets/js/main.js` is loaded with `defer`. By design it only handles scroll reveal (`.reveal`) and the footer year (`#year`).

## Security

A Content Security Policy `<meta>` tag in `index.html` starts from `default-src 'none'` and allows scripts, styles, images and fonts from the site itself only. So:

- Inline scripts and styles, and third-party assets (CDNs, hosted fonts, analytics), are blocked unless the policy is changed.
- External links use `rel="noopener noreferrer"`.

See also [SECURITY.md](../SECURITY.md) and the [security review](security-review.md).

## Paths

`index.html` uses relative asset URLs, so it works under `/<repo>/`. `404.html` can be served at any depth, so its home link is absolute: `/aurion-jewellery/`.

## Accessibility and SEO

- Skip link, labelled sections, one `h1`, and product names in each "Enquire" link for screen readers.
- Title, description, Open Graph tags, Twitter card and JSON-LD `Organization` (name only).
- Canonical URL, `og:url` and `og:image` are commented out until the address is known.

The visual direction and targets (WCAG 2.2 AA, performance budget) are in [design.md](design.md). They are goals; this document does not certify that they are met.
