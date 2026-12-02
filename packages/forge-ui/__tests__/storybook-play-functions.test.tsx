// Runs every story in Vitest (happy-dom), as portable stories: each story
// renders with the real Storybook decorators and parameters, its play function
// runs, and axe checks what it rendered. New stories are picked up automatically.
import { composeStories, setProjectAnnotations } from '@storybook/react-vite';

import preview from '../.storybook/preview.ts';
import { axeViolations } from '../tooling/axe/index.ts';

type StoriesModule = Parameters<typeof composeStories>[0];

// The glob loses each module's own types, so name the one method used here.
interface PlayableStory {
  run: (context?: { canvasElement?: HTMLElement }) => Promise<void>;
}

const project = setProjectAnnotations([preview]);

const modules = import.meta.glob<StoriesModule>('../src/**/*.stories.tsx', {
  eager: true,
});

const stories = Object.entries(modules).flatMap(([file, module]) =>
  Object.entries(composeStories(module) as Record<string, PlayableStory>).map(
    ([name, Story]) =>
      [`${file.replace('../src/', '')} > ${name}`, Story] as const,
  ),
);

beforeAll(project.beforeAll);

describe('storybook play functions', () => {
  it('finds the stories', () => {
    expect(stories.length).toBeGreaterThan(0);
  });

  it.each(stories)('%s passes its play function and axe', async (_, Story) => {
    const canvasElement = document.createElement('div');
    document.body.append(canvasElement);

    try {
      await Story.run({ canvasElement });

      expect(await axeViolations(canvasElement)).toEqual([]);
    } finally {
      canvasElement.remove();
    }
  });
});
