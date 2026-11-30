# Product showcases

Use a real product screenshot, an original UI example, or an interactive preview that illustrates the feature. The treatments below are for presentation surfaces. Keep essential text and controls outside a decorative fade or use a flat, interactive version.

## Radial fade

Use a localized mask to soften the edge of a dashboard preview into the page. The mask uses opacity stops, and the section background beneath the mask supplies the visible fade color. A preview on Pitch Black should therefore sit over `#08090a`. Place the mask on the media layer so the wrapper can keep a visible border.

```css
.showcase {
  padding: 1rem;
  border: 1px solid var(--color-charcoal-grey, #23252a);
  border-radius: 12px;
  background: var(--color-pitch-black, #08090a);
}

.showcase__media {
  mask-image: radial-gradient(ellipse 80% 70% at 0% 0%, black 15%, transparent 145%);
}

@media (min-width: 64rem) {
  .showcase {
    padding: 1.5rem;
  }

  .showcase__media {
    mask-image: radial-gradient(ellipse 80% 60% at 0% 0%, black 40%, transparent 155%);
  }
}
```

Move the origin when the interesting portion of the preview sits elsewhere. In Tailwind, use the equivalent arbitrary `mask-image` utility with the project's breakpoint prefix, or keep this CSS alongside the component.

## Section transitions

Use a contained absolute overlay or pseudo-element at the boundary between differently colored sections. Match the exact background at each end of the transition and put the fade behind content. Override the existing section colors through variables so the same overlay can work at multiple boundaries.

```css
.section-blend {
  position: relative;
  isolation: isolate;
}

.section-blend::before {
  content: "";
  position: absolute;
  inset: auto 0 0;
  z-index: -1;
  height: min(24rem, 100%);
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    var(--section-current, #08090a),
    var(--section-next, #0f1011) 85%
  );
}
```

A slightly wider decorative image can help when a showcase bleeds across the boundary. Use a full-width wrapper with inline overflow clipping so a transformed preview keeps the page free of horizontal scroll.

## Tilted product demo

Use a positive perspective on the parent and apply the rotation to the media. Keep an edge fade in a separate, pointer-transparent layer where needed. Use `transform-style: preserve-3d` on nested layers only when they need independent depth. Use `backface-visibility: hidden` on faces that should disappear when turned away.

```css
.showcase-stage {
  perspective: 2500px;
  perspective-origin: 50% 0;
}

@media (min-width: 48rem) and (prefers-reduced-motion: no-preference) {
  .showcase-stage__media {
    transform: rotateX(-25deg) rotateY(-20deg) rotateZ(-10deg) scale(1.05);
    transform-origin: top center;
    backface-visibility: hidden;
  }
}
```

For an entrance reveal, animate a separate wrapper from a small offset and low opacity to its resting position over roughly 600ms. If the brief calls for a blur, keep it brief and localized. Leave the image visible by default and apply the reveal through CSS or the project's existing motion library when motion is allowed.
