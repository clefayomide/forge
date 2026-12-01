import { symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { isEntryPoint } from '../cli.ts';
import { useTempDir } from './cli.mock.ts';

const dir = useTempDir();

describe('cli entry point detection', () => {
  it('matches only the script node was started with', () => {
    expect(isEntryPoint('file:///pkg/dist/cli.js', '/pkg/dist/cli.js')).toBe(
      true,
    );
    expect(isEntryPoint('file:///pkg/dist/cli.js', '/other/script.js')).toBe(
      false,
    );
    expect(isEntryPoint('file:///pkg/dist/cli.js', undefined)).toBe(false);
  });

  it('treats a symlinked bin (as npm installs it) as the entry point', () => {
    const target = join(dir.path, 'cli.js');
    const link = join(dir.path, 'forge-ui-skills');
    writeFileSync(target, '');
    symlinkSync(target, link);

    expect(isEntryPoint(pathToFileURL(target).href, link)).toBe(true);
  });
});
