import {
  mkdtempSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { isEntryPoint, run, USAGE } from '../cli.js';

describe('forge-ui-skills cli', () => {
  it('prints usage for --help', () => {
    const write = vi.spyOn(process.stdout, 'write').mockReturnValue(true);
    expect(run(['--help'])).toBe(0);
    expect(write).toHaveBeenCalledWith(USAGE);
    write.mockRestore();
  });

  it('fails until the installer is implemented', () => {
    const write = vi.spyOn(process.stderr, 'write').mockReturnValue(true);
    expect(run([])).toBe(1);
    write.mockRestore();
  });

  it('rejects unknown flags', () => {
    expect(() => run(['--nope'])).toThrow();
  });

  it('detects when it is the process entry point', () => {
    expect(isEntryPoint('file:///pkg/dist/cli.js', '/pkg/dist/cli.js')).toBe(
      true,
    );
    expect(isEntryPoint('file:///pkg/dist/cli.js', '/other/script.js')).toBe(
      false,
    );
    expect(isEntryPoint('file:///pkg/dist/cli.js', undefined)).toBe(false);
  });

  it('treats a symlinked bin (as npm installs it) as the entry point', () => {
    const dir = realpathSync(mkdtempSync(join(tmpdir(), 'forge-cli-')));
    try {
      const target = join(dir, 'cli.js');
      const link = join(dir, 'forge-ui-skills');
      writeFileSync(target, '');
      symlinkSync(target, link);
      expect(isEntryPoint(pathToFileURL(target).href, link)).toBe(true);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
