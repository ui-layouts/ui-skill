---
name: radial-fade
description: Build or fix radial falloff and edge fades for web product artwork, dashboards, and layered UI showcases. Use when a background preview should fade into its canvas while a foreground panel stays sharp, or when a board should dissolve toward its right and bottom edges.
---

# Radial Fade

Fade artwork with an alpha mask so it dissolves into the actual canvas. Keep the foreground panel on a separate, fully opaque layer.

## Choose the mask

- Use an elliptical mask for a focal region that gradually fades outward. Set the origin on the area that should stay clearest. A top-left origin keeps the leading panel and nearby details readable while the artwork falls off toward the right and bottom.
- Use two intersecting directional masks for a board with independent right and bottom fades. Start the falloff after the last detail the viewer needs to read.
- Mask the background wrapper, including any decorative shell or shadow that should fade with it. Leave the canvas, foreground panel, and any interactive controls outside that wrapper. Keep decorative layers out of hit testing and the accessibility tree.

## Layered showcase

```html
<section class="fade-scene" data-fade="radial">
  <div class="fade-scene__art" aria-hidden="true">
    <img src="dashboard-preview.png" alt="">
  </div>
  <div class="fade-scene__foreground">
    <!-- Render the project's foreground panel here. -->
  </div>
</section>
```

```css
.fade-scene {
  position: relative;
  isolation: isolate;
  display: grid;
  align-items: center;
  min-block-size: clamp(320px, 42vw, 520px);
  padding: clamp(16px, 4vw, 48px);
  overflow: hidden;
  background: var(--showcase-canvas, #08090a);
}

.fade-scene__art {
  position: absolute;
  inset: 24px 0 0 22%;
  pointer-events: none;
  mask-image: radial-gradient(
    ellipse 100% 100% at 9% 8%,
    black 16%, rgb(0 0 0 / 94%) 38%, rgb(0 0 0 / 48%) 67%, transparent 96%
  );
}

.fade-scene__art > img {
  display: block;
  inline-size: 100%;
  block-size: auto;
}

.fade-scene__foreground {
  position: relative;
  z-index: 1;
  inline-size: min(100%, 340px);
}

@supports (mask-composite: intersect) {
  .fade-scene[data-fade="edge"] .fade-scene__art {
    mask-image: linear-gradient(to right, black 57%, transparent 98%),
      linear-gradient(to bottom, black 51%, transparent 97%);
    mask-composite: intersect;
  }
}

.fade-scene[data-fade="off"] .fade-scene__art {
  mask-image: none;
}

@media (max-width: 48rem) {
  .fade-scene__art {
    inset-inline-start: 16px;
  }
}
```

Use project-owned artwork or render the project's own decorative dashboard in the art slot. For a board-only edge fade, omit the foreground and bring the artwork closer to the leading gutter. Keep an explicit stage height for a board-only composition because the art is positioned out of flow. At phone widths, recompose the layers around a smaller visible part of the board so the foreground remains full size.

## Verify

- Toggle the mask off and confirm that only the background artwork changes. A crisp foreground with unchanged text contrast is the test.
- Inspect both edges and the corners at narrow and wide widths. Adjust the origin, radii, or stops if the art ends abruptly or the fade hides information too early.
- Check on the intended canvas color. The alpha mask should reveal that surface, including when the project switches themes.
