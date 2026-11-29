// Shared by the cli-*.test.ts files: captured stdout/stderr and a temp dir.
import { mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { MockInstance } from 'vitest';

export interface Captured {
  stdout(): string;
  stderr(): string;
}

/** Captures process output for each test and restores it afterwards. */
export function useCapturedOutput(): Captured {
  let out: MockInstance<typeof process.stdout.write>;
  let err: MockInstance<typeof process.stderr.write>;

  beforeEach(() => {
    out = vi.spyOn(process.stdout, 'write').mockReturnValue(true);
    err = vi.spyOn(process.stderr, 'write').mockReturnValue(true);
  });
  afterEach(() => {
    out.mockRestore();
    err.mockRestore();
  });

  const text = (spy: typeof out) =>
    spy.mock.calls.map((c) => String(c[0])).join('');

  return { stdout: () => text(out), stderr: () => text(err) };
}

/** A fresh temp directory per test (real path, so symlinks compare cleanly). */
export function useTempDir(): { readonly path: string } {
  const dir = { path: '' };

  beforeEach(() => {
    dir.path = realpathSync(mkdtempSync(join(tmpdir(), 'forge-cli-')));
  });
  afterEach(() => rmSync(dir.path, { recursive: true, force: true }));

  return dir;
}
