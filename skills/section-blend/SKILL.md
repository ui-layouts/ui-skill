---
name: section-blend
description: Build or fix a soft transition between two web section backgrounds, including dashboards and product previews that cross the join. Use when asked to blend sections, soften a visible background seam, or fade one solid surface into another behind foreground content.
---

# Section Blend

Blend two solid surfaces behind the content. Match the upper and lower endpoints to the actual section colors so the transition joins both sections cleanly.

## Choose the coverage

- If a dashboard spans both backgrounds, put both surfaces inside one stage. Paint the upper color on the stage and reveal the lower color through an alpha mask on a background layer.
- If the page already has separate sections, keep their markup. Position an overlapping transition band on the upper or lower section that reaches the exact color of the adjacent section at the join. Set its height from the available space and keep its stacking below content and above the surface it covers.
- Reuse the project's background tokens. For a dark neutral preview, start with `#08090a` and `#242424`. Keep the interpolated region behind the content and reserve the endpoint colors for areas that should read as distinct surfaces.

## Dashboard spanning the join

Place the dashboard in normal flow. The background layer crosses the middle of the stage, while the dashboard and its controls stay fully opaque.

```html
<section class="blend-stage" aria-label="Runtime health">
  <div class="blend-stage__content">
    <!-- Render the project's dashboard here. -->
  </div>
</section>
```

```css
.blend-stage {
  --blend-upper: #08090a;
  --blend-lower: #242424;
  --blend-join: 50%;
  --blend-start: 32%;
  --blend-end: 68%;
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  padding: clamp(16px, 5vw, 64px);
  background: var(--blend-upper);
}

.blend-stage::before {
  content: "";
  position: absolute;
  z-index: -1;
  inset: var(--blend-join) 0 0;
  background: var(--blend-lower);
  pointer-events: none;
}

@supports (mask-image: linear-gradient(transparent, black)) {
  .blend-stage:not([data-blend="off"])::before {
    inset: 0;
    mask-image: linear-gradient(
      to bottom, transparent var(--blend-start), black var(--blend-end)
    );
  }
}

.blend-stage__content {
  inline-size: min(100%, 840px);
  min-inline-size: 0;
}
```

Keep `--blend-start` below `--blend-join` in numerical value and `--blend-end` above it. Move the join and both stops together when the section break moves. Set `data-blend="off"` when you need a hard-seam state for a preview toggle.

## Verify

- Inspect the area above the first stop and below the last stop. Each should match its adjacent section at the boundary.
- Check the seam with the effect off and on at desktop and mobile widths. Change the stop positions if the dashboard or other artwork hides the entire transition.
- Check that links, text, and focus outlines stay legible across both surfaces. Keep the background layer pointer-transparent and prevent it from entering the focus order.
