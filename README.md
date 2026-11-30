# Linear Taste

An independent Agent Skill for designing, building, and reviewing original web interfaces inspired by Linear's visual style.

## Install

Run this in your project and choose your agent when prompted.

```sh
npx skills add naymurdev/linear-taste --skill linear-taste
```

For Claude Code, target the agent directly with `-a claude-code`. For Codex, use `-a codex`. Add `-g` for a user-wide install.

## Use

In Claude Code, invoke `/linear-taste`. In Codex, invoke `$linear-taste`. You can also refer to the skill by name in a request.

> Use Linear Taste to build a dark, compact dashboard for our incident tracker. Keep our current navigation and use lime for the main action.

> Use Linear Taste to review our landing page. Check the feature layout, pill buttons, and small-screen typography.

The [skill instructions](skills/linear-taste/SKILL.md) cover when to use each pattern and link to the exact design tokens, component recipes, and optional showcase CSS. The format follows the [Agent Skills specification](https://agentskills.io/specification).
