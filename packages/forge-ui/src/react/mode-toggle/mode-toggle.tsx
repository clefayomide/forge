'use client';

import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { forwardRef, useState } from 'react';

import {
  DarkModeIcon,
  LightModeIcon,
  SystemModeIcon,
} from '../../icons/index.ts';
import { withForgeClass } from '../../internal/class-name/index.ts';
import { useTheme } from '../theme-provider/index.ts';
import type { Theme } from '../theme-provider/index.ts';

import {
  DEFAULT_MODE_TOGGLE_LABELS,
  MODE_TOGGLE_OPTIONS,
} from './constants.ts';
import { revealTheme } from './reveal.ts';
import type { ModeToggleProps } from './types.ts';

const ICONS = {
  light: LightModeIcon,
  system: SystemModeIcon,
  dark: DarkModeIcon,
} as const;

/**
 * Three buttons to choose the light, system or dark theme. Built on Base UI's
 * `ToggleGroup` and `Toggle`, and reads and sets the theme through `useTheme`,
 * so it must be inside a `ThemeProvider`. No button is pressed until the
 * theme is known (during server rendering and hydration).
 */
export const ModeToggle = forwardRef<HTMLDivElement, ModeToggleProps>(
  function ModeToggle(
    { size = 'md', animation = 'none', labels, className, ...props },
    ref,
  ) {
    const { theme, setTheme } = useTheme();
    // The theme the user just chose here, so `spin` doesn't run on page load.
    const [chosen, setChosen] = useState<Theme | null>(null);
    const text = { ...DEFAULT_MODE_TOGGLE_LABELS, ...labels };

    const choose = (
      value: Theme[],
      details: ToggleGroup.ChangeEventDetails,
    ) => {
      const next = value[0];
      // Pressing the chosen theme again would leave none pressed; keep it.
      if (next === undefined) return;

      setChosen(next);
      if (animation === 'circle-reveal' || animation === 'fade') {
        revealTheme(animation, next, details.event, () => setTheme(next));
      } else {
        setTheme(next);
      }
    };

    return (
      <ToggleGroup<Theme>
        aria-label={text.group}
        {...props}
        ref={ref}
        className={withForgeClass('forge-mode-toggle', className)}
        value={theme === undefined ? [] : [theme]}
        onValueChange={choose}
        data-size={size}
        data-value={theme}
        data-animation={animation === 'none' ? undefined : animation}
      >
        {MODE_TOGGLE_OPTIONS.map((option) => {
          const Icon = ICONS[option];

          return (
            <Toggle<Theme>
              key={option}
              value={option}
              aria-label={text[option]}
              className="forge-mode-toggle-item"
              data-chosen={chosen === option ? '' : undefined}
            >
              <Icon />
            </Toggle>
          );
        })}
      </ToggleGroup>
    );
  },
);
