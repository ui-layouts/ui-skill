# UI Skill

## Linear

An independent Agent Skill for designing, building, and reviewing original web interfaces inspired by Linear's visual style.

### Install

Run this in your project and choose your agent when prompted.

```sh
npx skills add ui-layouts/ui-skill --skill linear
```

For Claude Code, target the agent directly with `-a claude-code`. For Codex, use `-a codex`. Add `-g` for a user-wide install.

### Use

In Claude Code, invoke `/linear`. In Codex, invoke `$linear`. You can also refer to the skill by name in a request.

> Use the Linear design skill to build a dark, compact dashboard for our incident tracker. Keep our current navigation and use lime for the main action.

> Use the Linear design skill to review our landing page. Check the feature layout, pill buttons, and small-screen typography.

[Read the full guide on skills.sh](https://skills.sh/ui-layouts/ui-skill/linear).

## Standalone effects

Install the effect you need for your project's existing design.

| Skill | Use it for | Install |
| --- | --- | --- |
| [Section Blend](skills/section-blend/SKILL.md) | A soft join between two solid section backgrounds | `npx skills add ui-layouts/ui-skill --skill section-blend` |
| [3D Perspective](skills/3d-perspective/SKILL.md) | Contained dashboard tilt and raised layers | `npx skills add ui-layouts/ui-skill --skill 3d-perspective` |
| [Radial Fade](skills/radial-fade/SKILL.md) | Elliptical and edge masks behind crisp foreground UI | `npx skills add ui-layouts/ui-skill --skill radial-fade` |

## Component lab

The [preview project](preview/) shows Base UI components styled with the Linear skill. The Bento grid includes working form blocks, button variants, and interactive demos for Radial Fade, 3D Perspective, Section Blend, and entrance animation.

From a checkout of this repository, use Node.js 22.12 or later and run these commands. Open the local URL printed by Vite.

```sh
cd preview
npm ci
npm run dev
```

Run `npm run build` from the `preview` directory to create `dist/index.html`. You can open that standalone file directly in a browser.
