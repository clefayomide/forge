// Runs axe-core on rendered markup for the component accessibility tests.
import axe from 'axe-core';

/**
 * Accessibility violations inside `element`, one readable line per failing
 * node, so `expect(await axeViolations(container)).toEqual([])` shows what
 * failed. Colour contrast is skipped: tests run without CSS, and contrast is
 * checked on the tokens instead.
 */
export async function axeViolations(element: Element): Promise<string[]> {
  const results = await axe.run(element, {
    rules: { 'color-contrast': { enabled: false } },
  });

  return results.violations.flatMap((violation) =>
    violation.nodes.map(
      (node) => `${violation.id}: ${violation.help} (${node.html})`,
    ),
  );
}
