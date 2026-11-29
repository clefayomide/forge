# Component skill template

Copy this into `packages/forge-ui-skills/skills/forge-<name>/SKILL.md`. Replace every `<…>`, delete sections that don't apply, and keep the file under about 150 lines.

The API start marker names every export the skill documents: the component, its parts (`Dialog.Root`) or hooks (`useTheme`). The test fails if any value exported from `/react` isn't named by some skill. Run `pnpm nx run forge-ui-skills:generate-api` to fill the section.

````markdown
---
name: forge-<name>
description: Use when adding, styling or changing a <name> in an app that uses Forge UI, <the situations that should trigger it, phrased as a user would ask>.
---

# <Name>

<One sentence: what it is and what it's built on.>

## When to use it

- <Use it for …>
- <Use <other component> instead when …>

## Tier

<Simple: one element, no parts. | Compound: namespaced parts, listed below.>

## API

<!-- forge:api:start <Name> -->
<!-- forge:api:end -->

## Usage

```tsx
import { <Name> } from '@victorolorunfemi/forge-ui/react';

<the most common usage>
```

<One or two more examples: variants, render prop, controlled use.>

## Composition

- <How it combines with other Forge components, and the `render` prop.>

## Accessibility

- <What the component handles, and what the consumer must still provide (labels, titles).>

## Tokens used

- `--forge-<token>`: <what it controls>

## Do and don't

- Do <…>
- Don't <…>
````
