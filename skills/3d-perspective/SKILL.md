---
name: 3d-perspective
description: Build or fix contained 3D tilt and perspective for web dashboards, cards, and product showcases. Use for CSS perspective, rotateX or rotateY, raised translateZ layers, or a tilted panel that clips or leaves its frame.
---

# 3D Perspective

Put the perspective on a stage and transform the board inside it. Preserve the board's layout, keep the full transformed silhouette in frame, and use an optional raised layer when depth helps explain the effect.

## Set the geometry

1. Give the scene space in normal flow. Reserve the stage padding for both the flat and tilted bounds, including any raised element. Let the board determine the stage height on narrow screens.
2. Set a positive perspective on the stage. Start near `1100px` for a desktop dashboard. Use X rotation for pitch and Y rotation for yaw. Start near `rotateX(23deg) rotateY(-16deg) scale(.88)` for a wide board. Keep roll at zero for a clean perspective demo unless a rotated silhouette is part of the brief.
3. When one child needs independent depth, use `transform-style: preserve-3d` on the rig and a small positive `translateZ()` on that child. Apply mask, filter, opacity, and clipping to a separate layer if they flatten or cut off the depth you need.
4. Verify containment with the actual rendered corners. Increase the stage inset, reduce the scale or angle, or move the floating layer to a safer position when any edge runs outside the stage.

## Contained dashboard

```html
<div class="perspective-stage">
  <div class="perspective-rig" data-tilted="true">
    <div class="perspective-board">
      <!-- Render the project's dashboard here. -->
    </div>
    <div class="perspective-float">All regions healthy</div>
  </div>
</div>
```

```css
.perspective-stage {
  display: grid;
  place-items: center;
  padding: clamp(24px, 5vw, 64px);
  perspective: 1100px;
  perspective-origin: 50% 50%;
}

.perspective-rig {
  position: relative;
  inline-size: min(100%, 880px);
  min-inline-size: 0;
  transform-style: preserve-3d;
  transform-origin: center;
}

.perspective-rig[data-tilted="true"] {
  transform: rotateX(23deg) rotateY(-16deg) scale(.88);
}

.perspective-float {
  position: absolute;
  inset-inline-end: 20px;
  inset-block-end: 16px;
  max-inline-size: calc(100% - 40px);
}

.perspective-rig[data-tilted="true"] .perspective-float {
  transform: translateZ(56px);
}

@media (max-width: 48rem) {
  .perspective-rig[data-tilted="true"] {
    transform: rotateX(17deg) rotateY(-12deg) scale(.90);
  }

  .perspective-rig[data-tilted="true"] .perspective-float {
    transform: translateZ(32px);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .perspective-rig,
  .perspective-float {
    transition: transform 520ms cubic-bezier(.2, .7, .25, 1);
  }
}
```

Style the board and floating surface with the project's components and tokens. Keep the comparison control outside the stage and have it change `data-tilted`. Leave the flat state available for dense or interactive content, and place the floating surface where it avoids covering important values.

## Verify

- Toggle flat and tilted states at desktop, tablet, and phone widths. Include long labels and the tallest expected board.
- Compare the rendered rectangles of the board and raised layer with the stage using `getBoundingClientRect()`. Check all four edges in both settled frames and watch the transition for intermediate clipping.
- Verify that reduced motion applies the state change immediately and that every live control remains keyboard accessible.
