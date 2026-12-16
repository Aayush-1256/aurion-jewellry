# Product photos

Drop owner photos here, then point the matching `<img>` in `index.html` at them.

- Format: WebP, 4:5 portrait. Export 1200×1500 and 600×750.
- Name by slug, e.g. `necklace-celeste-pendant.webp` and `necklace-celeste-pendant-600.webp`.
- Example:
  `<img src="assets/img/photos/necklace-celeste-pendant.webp" srcset="assets/img/photos/necklace-celeste-pendant-600.webp 600w, assets/img/photos/necklace-celeste-pendant.webp 1200w" sizes="(min-width: 64rem) 25vw, (min-width: 36rem) 50vw, 100vw" alt="Celeste Pendant on a gold-tone chain, photographed on linen" width="1200" height="1500">`
- Hero: a photo on a dark backdrop works best; it is shown whole (`object-fit: contain`).
- Always rewrite the `alt` to describe the actual photo.
