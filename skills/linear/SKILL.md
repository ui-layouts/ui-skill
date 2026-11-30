---
name: linear
description: Design, implement, or review original web interfaces using Linear-inspired dark styling, compact spacing, Inter typography, and layered neutral surfaces. Use when a user asks for Linear-inspired visual styling for an app, marketing site, form, or product showcase.
---

# Linear

Apply the design direction to the user's product, content, and assets. Use the user's own branding and compose an original interface. Reuse the project's components and conventions where they support the requested design.

## Choose the interface pattern

| Context | Starting point |
| --- | --- |
| App or dashboard | Start with Pitch Black and use Graphite and Deep Slate for panels. Use compact rows, understated navigation, and a Neon Lime primary action with dark text and a 6px radius. Use a sidebar when the navigation structure warrants one. |
| Marketing page or public form | Keep copy sections on Pitch Black. Use flat Porcelain pill buttons for primary actions and near-black outlined pills for secondary actions. Use a split layout for features and place showcases where they explain the product. |
| Mixed product page | Use the marketing treatment for page actions and the app treatment inside the product preview. Keep each area to a single visually dominant action. |

## Design and verify

1. Identify the main action and the information a reader needs first. For a review, prioritize issues that affect hierarchy, readability, or use.
2. Implement the foundation as semantic CSS custom properties or in the project's existing token system. Use Inter Variable for interface text and Berkeley Mono for technical content when the font is available. Use restrained borders and sharp, low-opacity shadows to separate dark layers.
3. Use the product showcase recipes when the brief calls for a masked preview, a section transition, or a tilted demo.
4. Check narrow and wide layouts, including long content, and keep the dark palette and typographic hierarchy at every width. Check keyboard focus, text and control contrast, and any loading, empty, and error states affected by the work. Keep animated showcases legible with reduced motion enabled.

## Design system

The values below are defaults for this design direction. Use the component-specific recipes for exceptions to the base spacing and radius.

### Color roles

| Role | Color | Use |
| --- | --- | --- |
| Canvas | Pitch Black `#08090a` | Page background and recessed surfaces |
| Panel | Graphite `#0f1011` | Standard cards and subtle row hover |
| Raised panel | Deep Slate `#161718` | Elevated cards and stronger hover |
| Primary foreground | Porcelain `#f7f8f8` | Headings, body text, key icons, and the primary marketing CTA fill |
| Secondary foreground | Storm Cloud `#8a8f98` | Descriptions, labels, and de-emphasized icons on dark surfaces |
| Muted neutral | Fog Grey `#62666d` | Low-emphasis details where contrast permits |
| Light neutral | Light Steel `#d0d6e0` | Secondary controls, field labels, and visible outlines |
| Panel border | Charcoal Grey `#23252a` | Subtle panel edges and inset rings |
| Divider | Muted Ash `#323334` | Hairline row separators and quiet dividers |
| Solid field | Gunmetal `#383b3f` | Filled inputs, badges, and tertiary surfaces |
| Light detail | Alabaster `#e5e5e6` | Occasional fine informational strokes |
| App action | Neon Lime `#e4f222` | Main app action background and selected emphasis on important data points |
| Link and accent | Aether Blue `#5e6ad2` | Editorial row links and occasional decorative highlights |
| Success | Forest Green `#008d2c`, Emerald `#27a644` | Success indicators and completion states |
| Error | Warning Red `#eb5757` | Errors and critical messages |
| Information | Cyan Spark `#02b8cc` | Informational indicators |
| Category accents | Deep Violet `#6366f1`, Amethyst `#8b5cf6` | Small, localized content accents |

Keep saturated color sparse. Reserve Neon Lime for the main app action, its focus cue, and deliberate data emphasis. Keep status colors tied to state and pair them with a label or an icon with an accessible name. Use Porcelain or Storm Cloud for monochrome interface icons according to importance.

Verify contrast on the actual surface and in every relevant state. Target WCAG AA, including 4.5:1 for normal text and 3:1 for large text and required control boundaries. Use Light Steel for small text on Gunmetal and a lighter Aether Blue variant such as `#8792ef` for small links on dark surfaces. Check labeled input values, placeholders, and keyboard focus independently.

### Typography and spacing

- Use Inter Variable across headings, body, labels, and controls. Suggested variable weights are 300, 400, 510, and 590. Start with tracking of `-0.22px` for display, `-0.13px` for body, and `-0.11px` for small text. Use neutral tracking for CTA labels.
- Use Berkeley Mono at weight 400 for code, technical values, and shortcuts. Start at 12–14px and use line heights of 1.3–1.7 depending on the content. Use a monospace fallback when Berkeley Mono is unavailable. Code blocks use dark fills, restrained borders, and syntax highlighting with readable contrast.
- Use 10px for incidental captions, 14px for body, 24px for standard headings, 40–48px for large feature headings, and 64–72px for display. Step large headings down on narrow screens and increase supporting text when needed for legibility.
- Start with a 4px spacing unit. The reference scale is `4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 80, 96, 128`px. Use 8px within components, 12px for a comfortable compact panel, and 24px between related sections or row groups.
- Use 6px radii for standard controls and cards, 2px for small tags, 4px for solid badges, 12px for prominent surfaces, and 9999px for pills.

### Components and states

| Component | Treatment |
| --- | --- |
| Primary app action | Neon Lime fill, Pitch Black text, 6px radius, and 12px × 24px padding as a roomy default. |
| App navigation | Use transparent backgrounds and subdued text for recurring items. Use a 2px radius on compact items and subtle surface shifts or a contained inset shadow for hover or selection. Prominent ghost links can use Porcelain with square edges. Quiet inline controls can use Light Steel with 6px horizontal padding. |
| Marketing CTA | Use a 9999px radius, shadowless surface, and 14px text at weight 510. Use Porcelain fill with Pitch Black text for the primary CTA, including form submission. For secondary actions use `#1a1b1d`, a 1px `rgb(255 255 255 / 7%)` border, and Porcelain text. Align an optional shortcut hint in a small pill on the right and check its contrast against the button. |
| Standard card | Use Graphite, a 6px radius, 8–12px padding, and `0 2px 4px rgb(0 0 0 / 40%)` when elevation helps. |
| Elevated card | Use Deep Slate, a 12px radius, and the inset edge `0 0 0 1px #23252a inset`. Square the bottom corners when the card meets a flush section below. |
| Nested card | Use Pitch Black, a 12px radius, 8px padding, and a flat surface. |
| Outline app input | Use a transparent fill, Porcelain text, a 6px radius, and 12px × 14px padding. Charcoal Grey is the baseline edge. Increase the border contrast where the field boundary identifies the control. |
| Filled form input | Use Gunmetal with a 6–8px radius. Use Light Steel for readable placeholder text and Porcelain for entered values. Place a 12–13px label in Porcelain or Light Steel directly above the field with a 6–8px gap. Use the standard marketing CTA for submit. Supporting copy can sit alongside it in Storm Cloud at about 13px and wrap below on small screens. |
| Badge | Use Gunmetal fill, a 4px radius, 6px horizontal padding, and a readable secondary foreground. |

Use restrained hover changes in tone or opacity and keep transforms minimal. Give keyboard focus a distinct outline or border, using Neon Lime for the primary app action and a high-contrast neutral for other controls. Use a quiet, muted loading indicator and respect reduced-motion preferences. For empty states, pair Storm Cloud copy with a simple icon where it helps explain the state. Keep chart series muted and use labels alongside any accent that conveys meaning.

### Layout recipes

- **App shell.** Use full-bleed dark backgrounds. A sticky top bar and left sidebar suit applications with multiple destinations. Keep the main content aligned to shared gutters. On narrow screens, use an adaptive navigation pattern and keep controls comfortably sized.
- **Marketing shell.** Use a shared centered width and gutter system for the header and main sections inside a full-bleed dark canvas. Use a left-aligned hero heading at 64–72px and weight 590. Place a short Storm Cloud subtitle at 13–14px roughly 16–20px below it.
- **Feature text.** On wide screens, try a 40% heading column and a 40% description and link column with the rest used as the gap. Set the heading at 40–48px, weight 590–600, with Porcelain and tight tracking. Let the column determine natural wrapping. In the description, use a Porcelain semibold opening phrase with a Storm Cloud regular continuation in the same paragraph. Keep the section directly on the canvas and stack columns on smaller screens.
- **Editorial rows.** Align title, metadata, and action in three columns. Use 14px Porcelain at weight 590 for titles, 14px Storm Cloud at weight 400 for metadata, and a right-aligned blue link with an underline cue. Separate rows with 1px Muted Ash hairlines. On hover or focus within, use Graphite or Deep Slate with a 6px radius. Use 12px Storm Cloud group labels with about 24px of space above. Reflow metadata and the action into a readable order as space narrows.

## Product showcases

Use a real product screenshot, an original UI example, or an interactive preview that illustrates the feature. The treatments below are for presentation surfaces. Keep essential text and controls outside a decorative fade or use a flat, interactive version.

### Radial fade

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

### Section transitions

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

### Tilted product demo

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
