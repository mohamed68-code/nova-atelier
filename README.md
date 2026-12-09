# NOVA — Halo H1

A premium single-product storefront for a fictional audio brand. Static, no build step, no external requests.

Live: https://mohamed68-code.github.io/nova-atelier/

## Design system

Generated with [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (`scripts/search.py`), not from defaults:

- **Pattern** — feature-rich showcase with a storytelling hero (hero → pinned engineering story → spec grid → finish picker → lineup → owners → buy)
- **Style** — exaggerated minimalism (oversized display type, deep negative space) over an OLED-dark base, with liquid-glass nav and translucent panels
- **Palette** — `#0B0A09` ink, `#F4EFE7` bone, single gold accent `#C9A227` (from the "premium dark + gold" set, lifted for 4.5:1 contrast on dark)
- **Type** — Playfair Display 900 for display, Inter for body, JetBrains Mono for labels and figures
- **Motion** — GSAP ScrollTrigger presets from `motion.csv`: one pinned section only (scrub, 230% distance), layered parallax at 9–12% on decorative layers only, reveals at 400–700 ms `power2.out`, count-ups on enter, `prefers-reduced-motion` renders the final state

## Structure

```
index.html          markup
assets/site.css     design system, layout, components
assets/site.js      motion + cart (GSAP timeline, ScrollTrigger, localStorage cart)
assets/vendor.js    GSAP 3.13 + ScrollTrigger, inlined
assets/fonts.css    Playfair Display / Inter / JetBrains Mono as base64 woff2 (latin)
```

Everything is self-hosted: no CDN, no Google Fonts request, no image files. The product art is hand-written SVG.

## Notes

- Cart is real (add, quantity, remove, subtotal, free-shipping meter, persistence). Checkout is a demo and takes no money.
- NOVA is a fictional brand. The reviews are written for the demo.
- Verified at 320, 390, 768 and 1280 px.
