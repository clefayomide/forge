import { Button } from '../../button/index.ts';
import { Flex } from '../../flex/index.ts';
import { Text } from '../../text/index.ts';

import { useTheme } from '../theme-provider.tsx';

/**
 * Shows what `useTheme` returns (`unknown` for `undefined`) and has one
 * button per theme. Used by every ThemeProvider test.
 */
export function ThemeProbe() {
  const { theme, resolvedTheme, setTheme, themes } = useTheme();

  return (
    <Flex direction="column" gap="sm">
      <Text data-testid="theme">{theme ?? 'unknown'}</Text>
      <Text data-testid="resolved-theme">{resolvedTheme ?? 'unknown'}</Text>
      <Flex gap="sm">
        {themes.map((option) => (
          <Button
            key={option}
            variant="outline"
            aria-pressed={theme === option}
            onClick={() => setTheme(option)}
          >
            {option}
          </Button>
        ))}
      </Flex>
    </Flex>
  );
}

export const isDark = () => document.documentElement.classList.contains('dark');
