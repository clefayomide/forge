---
name: forge-theme-provider
description: Use when adding dark mode, a theme switcher or a light, dark and system theme to an app that uses Forge UI - reading or changing the current theme with useTheme, saving the user's theme choice, following the operating system's setting, keeping tabs in sync, or stopping a server-rendered page (Next.js, Remix, Astro) from flashing the wrong theme or logging hydration warnings.
---

# ThemeProvider and useTheme

A React context with no element of its own: it holds the light, dark or system theme, saves the choice in `localStorage`, follows the operating system for `system`, keeps open tabs in sync, and sets the `dark` class on `<html>` that switches every Forge token. `useTheme()` reads and changes it. `getThemeScript()` (from `/theme-script`) applies the theme before the page paints.

## When to use it

- Use it once, around the whole app, whenever users can choose a theme or the app should follow the OS.
- An app that only ever shows one mode doesn't need it: add the `dark` class to `<html>` yourself, or leave it off.

## Tier

Provider and hook: `<ThemeProvider>` renders only its children; `useTheme()` must be called inside it.

## API

<!-- forge:api:start ThemeProvider useTheme -->
<!-- Generated from the component types by `pnpm nx run forge-ui-skills:generate-api`. Do not edit. -->
<!-- prettier-ignore-start -->

### `ThemeProvider`

Holds the light, dark or system theme for the app: saves the user's choice
in localStorage, follows the operating system for `system`, keeps tabs in
sync, and sets the `dark` class on `<html>`. Renders no element. CSS
transitions are off for the moment the theme changes (unless
`disableTransitionOnChange` is `false`), so the whole page switches
together.

During server rendering and hydration the theme is `undefined`, so the
server and browser render the same markup. Pair it with `getThemeScript`
(from `/theme-script`) so server-rendered pages don't flash the wrong theme.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The app. ThemeProvider renders no element of its own. |
| `defaultTheme` | `"light" \| "dark" \| "system"` | `'system'` | The theme used until the user chooses one. |
| `disableTransitionOnChange` | `boolean` | `true` | Turns CSS transitions off for the moment the theme changes, so every colour on the page switches in the same frame. Set it to `false` to let elements with colour transitions ease into the new theme. |
| `storageKey` | `string` | `'forge-theme'` | The `localStorage` key the chosen theme is stored under. |

### `useTheme`

```ts
useTheme: () => UseThemeResult
```

<!-- prettier-ignore-end -->
<!-- forge:api:end -->

`useTheme()` returns:

| Field           | Type                             | Description                                                      |
| --------------- | -------------------------------- | ---------------------------------------------------------------- |
| `theme`         | `Theme \| undefined`             | The chosen theme; `undefined` on the server and during hydration |
| `resolvedTheme` | `'light' \| 'dark' \| undefined` | The theme shown, with `system` resolved                          |
| `setTheme`      | `(theme: Theme) => void`         | Chooses and saves a theme                                        |
| `themes`        | `readonly Theme[]`               | `['light', 'dark', 'system']`, in display order                  |

Also exported from `/react`: the types `ThemeProviderProps`, `UseThemeResult`, `Theme`, `ResolvedTheme` and `ThemeConfig`. From `/theme-script`: `getThemeScript(config?: ThemeConfig): string`, and the types `Theme` and `ThemeConfig`.

## Usage

Server-rendered app (Next.js app router shown). Pass one config to both the script and the provider, render the script first in `<head>`, and add `suppressHydrationWarning` to `<html>`, because the script sets its class before React hydrates:

```tsx
// app/layout.tsx (a server component)
import { ThemeProvider } from '@victorolorunfemi/forge-ui/react';
import { getThemeScript } from '@victorolorunfemi/forge-ui/theme-script';
import type { ThemeConfig } from '@victorolorunfemi/forge-ui/theme-script';

const themeConfig: ThemeConfig = { defaultTheme: 'system' };
const themeScript = getThemeScript(themeConfig);

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider {...themeConfig}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

With a Content Security Policy, pass the request's nonce: `<script nonce={nonce} …/>`. A client-only app (Vite) can skip the script: the provider sets the class before the first paint.

Reading and changing the theme:

```tsx
'use client';
import { Button, useTheme } from '@victorolorunfemi/forge-ui/react';

export function DarkModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // resolvedTheme is undefined during server rendering and hydration.
  return (
    <Button
      variant="ghost"
      aria-pressed={resolvedTheme === 'dark'}
      disabled={resolvedTheme === undefined}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      Dark mode
    </Button>
  );
}
```

## Server rendering and hydration

- The server can't read `localStorage` or the OS setting, so `theme` and `resolvedTheme` are `undefined` on the server and during hydration, then update. Server and browser markup always match.
- Anything that depends on the theme (a selected option, an icon) must handle `undefined`. Don't substitute a guess such as `'light'` in markup, or hydration will mismatch for dark-mode users.
- The page itself never flashes when `getThemeScript()` is in `<head>`: colours come from the `dark` class, which the script sets before the first paint.

## Storage and other browsers' limits

- Every `localStorage` access is guarded, and writes are only attempted after a test write succeeds. When it's blocked (privacy settings, sandboxed iframes) or full, switching still works for the session and isn't saved. Full storage still reads a theme saved earlier.
- An unknown saved value falls back to `defaultTheme`. When `matchMedia` is missing, the OS is treated as light.
- An invalid config (an empty `storageKey`, an unknown `defaultTheme`) throws, from both the provider and `getThemeScript`.

## Composition

- Use one ThemeProvider per document; there is one `<html>` class to set.
- CSS transitions are off for the moment the theme changes (`disableTransitionOnChange`, on by default), so every colour switches in the same frame instead of some easing in late. For a gentle change, use ModeToggle with `animation="fade"`.
- Everything Forge renders follows the class automatically. App CSS should use Forge tokens (`var(--forge-background)`) rather than its own light and dark values.

## Accessibility

- A theme switch is a control like any other: give it a visible label or an accessible name, and show which theme is selected (`aria-pressed` on toggle buttons).
- Respect `system` as the default, so users who set dark mode in their OS get it without choosing again.

## Tokens used

- None directly. The `dark` class switches every colour token defined in `tokens.css` under `.dark`, and `color-scheme` for native controls and scrollbars.

## Do and don't

- Do pass the same config to `ThemeProvider` and `getThemeScript`.
- Do render the script before any stylesheet or other script in `<head>`.
- Don't read `localStorage` or `matchMedia` for the theme yourself; use `useTheme()`.
- Don't render different markup on the server for a guessed theme; wait for `resolvedTheme`.
