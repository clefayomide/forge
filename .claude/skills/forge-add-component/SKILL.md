---
name: forge-add-component
description: Use when adding a new component to Forge UI (packages/forge-ui) or making a substantial change to an existing one, end to end - tier, Base UI primitive or useRender, API, tokens, styles, tests, stories, its component skill, exports, size and the human review gate.
---

# Adding a Forge UI component

This skill covers what is specific to Forge. For general standards, follow the shared skills and don't restate them: `frontend-accessibility`, `frontend-testing`, `frontend-linting`, `frontend-architecture`, `frontend-code-organisation`, `frontend-code-review` and `git-commit`.

## The review gate (never skip)

- **One component per review unit.** `ThemeProvider` and `useTheme` are one unit. Nothing else is grouped unless the human says so.
- Build the whole unit, run the checks, commit it, then **stop and post a review packet** (see the end of this skill).
- **Don't start, scaffold or pre-write anything for the next component** while waiting.
- On requested changes: apply them, rerun the checks, commit, post an updated packet. Repeat until approved.
- Only after approval: set the status to `approved` in the review log of `plan/FORGE-DESIGN-SYSTEM.md` (date, component, the feedback in one line), commit, then move on.
- If the work would change an approved component or an existing token's value, stop and ask first, and state the impact.

## 1. Confirm it's planned

Build only components in the inventory in `plan/FORGE-DESIGN-SYSTEM.md`, in its order. Set the status to `in progress`.

## 2. Choose the tier

- **Simple:** one element, no meaningful parts. Usage is just `<Badge>New</Badge>`: no `.Root`, no required children.
- **Compound:** real parts. Use Base UI's part names as a namespace (`Tabs.Root`, `Tabs.List`, `Tabs.Tab`, `Tabs.Panel`). Never invent another hierarchy or collapse parts into props (`<Dialog title="…" />`). Overlay `Popup` parts bundle Portal, Positioner and Backdrop, with escape hatches (`portal={false}`, `container`, `backdrop={false}`, `positionerProps`). Put each part in its own module (`tabs-root.tsx`, `tabs-list.tsx`) named after the part (`export const Root = forwardRef(function Root …)`), and export the namespace from `index.ts` as a plain object, `export const Tabs = { Root, List, Tab, Panel }`, not `export * as`, which the build turns into a runtime helper. The skill's API block lists the parts (`<!-- forge:api:start Tabs.Root Tabs.List -->`).
- For a simple component that also needs composable parts, export an `XParts` namespace beside it (`CheckboxParts.Root`). Never attach static properties to the function, because that breaks tree-shaking.

## 3. Build on Base UI

- Use the Base UI primitive when one exists. Don't reimplement behaviour it provides.
- Otherwise use `useRender` (`@base-ui/react/use-render`) with `mergeProps` (`@base-ui/react/merge-props`). Pass `state` so it becomes `data-*` attributes.
- Check the installed Base UI version's API before relying on a prop.

## 4. Design the API

Every component:

- accepts `className` as a string or `(state) => string`, merged with its `forge-<name>` class by `withForgeClass` (`src/internal/class-name`);
- forwards its ref with `forwardRef` (the peer range includes React 18, where `ref` is not a prop) and spreads the remaining props onto the element;
- supports `render` for polymorphism (never `asChild`);
- exposes state as Base UI `data-*` attributes, and variants as `data-variant`, `data-size` and so on;
- exports `<Name>Props` (and each part's props for compound components);
- takes an optional `animation` prop typed from an `as const` tuple, rendered as `data-animation`. Omitted or `'none'` means no motion. Compound components put it on `Root`, or on `Popup` for portalled overlays.

## 5. Files

One folder per component under `packages/forge-ui/src/react/<name>/`:

```
index.ts           public exports only
<name>.tsx         implementation, starting with 'use client' if it uses hooks or events
constants.ts       `as const` tuples of variant, size and animation values
types.ts           exported props and state, with unions derived from constants.ts
<name>.css         styles, in @layer forge
<name>.stories.tsx
__tests__/<name>-<behavior>.test.tsx   one file per behaviour
__tests__/<name>.mock.tsx             shared setup, if any
```

Import types with `import type`, re-export them with `export type`, and import the source file with its extension (`./types.ts`, `./button.tsx`), never `.js` or no extension; lint enforces this. Use `types.ts`, never a hand-written `.d.ts`. Icons come from `src/icons` (`import { CloseIcon } from '../../icons/index.ts'`), never an inline `<svg>` in a component, story, doc or test (a test enforces this). Use an existing icon when one fits; if none does, add it as `src/icons/<name>-icon.tsx` with `createIcon` (16×16 grid, drawn as strokes), named by purpose (`CloseIcon`, `ExpandIcon`), not by shape (`XIcon`, `ChevronDownIcon`), export it from `src/icons/index.ts`, and it appears in the Icons story automatically. Group imports as `frontend-code-organisation` describes: external packages, other modules (`../name/index.ts`), then the component's own files (including `../<name>.tsx` from `__tests__`); lint (`import-x/order`) enforces the groups and their order, and `--fix` sorts them.

## 6. Tokens

- Use existing tokens. Add one only when none expresses the intent.
- Mode-dependent tokens go in `src/styles/tokens.css`, in both `:root` and `.dark`, with a semantic name (purpose, not appearance).
- Text pairs follow `--forge-x` / `--forge-x-foreground` so the contrast test finds them; any other pair goes in `contrast-pairs.json`.
- Component-scoped tokens (`--forge-<name>-height-sm`) go at the top of `<name>.css`, referencing semantic tokens. Spacing (gaps, padding, insets) references the scale: `--forge-<name>-gap: var(--forge-space-2)`.
- Log every new or changed token in the plan file. The Colors and Spacing pages pick up new tokens automatically.
- Never use one-off raw colours, sizes or durations. Make a token first.

## 7. Styles

- Wrap everything in `@layer forge`. Select on `.forge-<name>` and `data-*` attributes.
- Hairline 1px borders, not heavy shadows. Hover shifts lightness, not hue. Use the brand colour sparingly.
- Focus ring: `--forge-ring-width` of `--forge-ring` with `--forge-ring-offset`. Never remove it.
- Transitions use `--forge-duration-base` and `--forge-ease-out`. Under `prefers-reduced-motion: reduce`, motion becomes a short opacity fade (`forge-fade-in` at `--forge-duration-fast`) or nothing: entrances fade rather than pop in, and anything that only moves (a shake, a spin) stops.
- Add `@import '../react/<name>/<name>.css';` to `src/styles/index.css`. Components never import CSS themselves.
- Contrast preferences: colours come from tokens, so `prefers-contrast: more` (stronger `--forge-border`, 7:1 `--forge-muted-foreground`) applies by itself; add a rule only when a state relies on a subtle difference (ModeToggle's pressed edge). In `@media (forced-colors: active)`, give every state shown only by colour (pressed, dragging, invalid) another cue: a thicker or solid border (`--forge-border-width-strong`), or system colours (`Highlight`, `HighlightText`) with `forced-color-adjust: none`, since browsers force author system colours too. `sources-forced-colors.test.ts` enforces both.
- Check light and dark mode, and once with DevTools › Rendering emulating `forced-colors: active` and `prefers-contrast: more`.

### Feel (from the `apple-design` skill)

- **Respond on press.** Anything people press has an `:active` state that changes at once, plus `-webkit-tap-highlight-color: transparent` and `touch-action: manipulation` (the browser's grey tap flash and double-tap delay go). `sources-interaction.test.ts` lists the pressable elements; add yours.
- **Hover only where it exists.** Every `:hover` rule sits in a top-level `@media (hover: hover)` block, or it sticks after a tap on touch screens. A test fails on any other `:hover`.
- **Big enough to press.** A control drawn smaller than `--forge-target-size-min` (24px) pads its hit area with an invisible `::before`, without growing.
- **Interruptible.** State changes (open, checked, selected, a moving thumb or indicator) use transitions, which restart from where they are; keyframes are for one-off entrances.
- **Anchored and symmetric.** Popups scale from Base UI's `--transform-origin` (the trigger) and leave the way they came. A modal Dialog dims the page behind it; a non-modal panel doesn't.
- **Translucency has a fallback.** A `backdrop-filter` surface turns solid under `prefers-reduced-transparency: reduce`.

## 8. Tests

Follow `frontend-testing`: one behaviour per file with exactly one `describe` block (no nesting, no `describe.each`), named `<name>-<behavior>.test.tsx` (for example `button-variants`, `button-keyboard`, `button-accessibility`), never a bare `<name>.test.tsx`. Shared setup goes in `<name>.mock.tsx` in the same `__tests__` folder. Together the files cover: defaults; every variant, size and tone attribute; `className` (string and function) and ref forwarding; `render`; keyboard and pointer interaction through `userEvent` (`user.tab()`, `user.keyboard('{Enter}')`), never `fireEvent`, which does not run the browser's default actions, and always checked positively first (Enter fires) before negatively (disabled ignores it); disabled and invalid states; controlled and uncontrolled use; every `animation` value, plus the CSS contract from `animationRules` (`tooling/motion`: every value styled, each with a reduced-motion rule that stops the movement, either `none` or a swap to `forge-fade-in`); and one axe check with zero violations, through `axeViolations` (`tooling/axe`). Compound components also test part wiring (ARIA relationships, focus, open and close). Import the component module directly, not the barrel. Coverage stays at 80% or more. `test-react18` runs the same component tests against React 18.

## 9. Stories

Autodocs, typed controls, one story per variant, size and state, an `Animations` story, and `play` functions for interactions. Add short usage notes: when to use it, accessibility, and one do and one don't. Check the a11y panel in both modes. The `test` target (and CI) runs every story with its `play` function and an axe check (`__tests__/storybook-play-functions.test.tsx`, happy-dom, no CSS), so a play function must not depend on layout or styles.

Build stories with Forge itself: Flex and Grid for layout, Text and Heading for copy, and their props for spacing, never a `div`, a `span` or an inline `style` (`__tests__/stories-use-forge-components.test.ts` enforces this). Native elements appear only as a `render` target (`render={<ul />}`) and the list items inside it. In tests, keep a native element when it is what the test is about (an `<li>` in a list, an `<a>` passed to `render`); use Forge components for the scaffolding around it (`<Flex render={<main />}>` for a landmark, `<Text id="label" render={<span />}>` for a label).

## 10. Component skill

Create `packages/forge-ui-skills/skills/forge-<name>/SKILL.md` from [the template](references/component-skill.md), then run `pnpm nx run forge-ui-skills:generate-api` to fill the API section. Never edit between the API markers by hand. Keep the skill under about 150 lines.

## 11. Exports and size

- Export it from `src/react/index.ts` (values and types).
- Add a `.size-limit.json` entry importing only this component from `dist/react/index.js`, with a `limit` about 10% above its measured size, rounded up to the next 25 B. size-limit always leaves peers out, so when the component wraps a Base UI part, add a reference entry for that part from `node_modules/@base-ui/react/<part>/index.mjs` (no limit) and report both figures.
- The new CSS and export also grow `styles.css` and `Whole barrel`. Raise those limits the same way, never by more than the growth needs, and state each raise and its reason in the review packet.
- The `./react/<name>` subpath needs nothing extra: the build adds one entry per folder in `src/react/`.
- Justify any new dependency's gzipped cost in the review packet.
- Declare what it may bring into an app's bundle in `COMPONENT_CONTENTS` (`packages/forge-ui/__tests__/build-output.mock.ts`): the other Forge components it uses and the Base UI parts it is built on. `test-build` bundles the built package and fails when a component brings in anything else, when the barrel and its subpath bundle differently, or when its module loses `'use client'`. A compound component lists its part modules in `COMPONENT_MODULES` in the same file.

## 12. Checks and commit

```sh
pnpm nx run-many -t lint typecheck test test-react18 test-build build check-package size check-api
pnpm nx format:check
```

Fix every failure; never weaken a rule, threshold or budget. Make one commit for the component, including the plan file update (status `in review`, tokens and decisions).

## Review packet

Post this, then stop:

1. **What was built:** tier, Base UI primitive or `useRender`, the API, and usage snippets.
2. **How to review:** the exact Storybook stories to open, and the states to check in light and dark mode.
3. **Checks:** tests, axe, coverage, and size against its budget, with every budget raised (old → new and why).
4. **Tokens** added or changed.
5. **Skill path:** `packages/forge-ui-skills/skills/forge-<name>/SKILL.md`.
6. **Decisions** made and open questions.

## Definition of done

- [ ] Tier, primitive and API follow sections 2–4
- [ ] Files follow section 5, styles section 7, tokens section 6
- [ ] Tests cover section 8 with zero axe violations
- [ ] Stories cover every variant, size, state and animation
- [ ] Component skill written, API generated, `check-api` passes
- [ ] Exported from `/react`, with a size entry and limit
- [ ] All checks pass, one commit, plan file updated
- [ ] Review packet posted, and nothing started on the next component
