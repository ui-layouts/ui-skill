---
name: linear-taste
description: Design, implement, or review original web interfaces using Linear-inspired dark styling, compact spacing, Inter typography, and layered neutral surfaces. Use when a user asks for Linear-inspired UI or invokes Linear Taste for an app, marketing site, form, or product showcase.
---

# Linear Taste

Apply the design direction to the user's product, content, and assets. Use the user's own branding and compose an original interface. Reuse the project's components and conventions where they support the requested design.

## Choose the interface pattern

| Context | Starting point |
| --- | --- |
| App or dashboard | Start with Pitch Black and use Graphite and Deep Slate for panels. Use compact rows, understated navigation, and a Neon Lime primary action with dark text and a 6px radius. Use a sidebar when the navigation structure warrants one. |
| Marketing page or public form | Keep copy sections on Pitch Black. Use flat Porcelain pill buttons for primary actions and near-black outlined pills for secondary actions. Use a split layout for features and place showcases where they explain the product. |
| Mixed product page | Use the marketing treatment for page actions and the app treatment inside the product preview. Keep each area to a single visually dominant action. |

## Design and verify

1. Read the [design system](references/design-system.md) for exact colors, type, spacing, and component treatments. Identify the main action and the information a reader needs first. For a review, prioritize issues that affect hierarchy, readability, or use.
2. Implement the foundation as semantic CSS custom properties or in the project's existing token system. Use Inter Variable for interface text and Berkeley Mono for technical content when the font is available. Use restrained borders and sharp, low-opacity shadows to separate dark layers.
3. Read the [showcase techniques](references/showcases.md) when the brief calls for a masked product preview, a section transition, or a tilted demo. Use original or supplied visuals that explain a feature.
4. Check narrow and wide layouts, including long content, and keep the dark palette and typographic hierarchy at every width. Check keyboard focus, text and control contrast, and any loading, empty, and error states affected by the work. Keep animated showcases legible with reduced motion enabled.
