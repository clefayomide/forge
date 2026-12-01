import { run, USAGE } from '../cli.ts';
import { useCapturedOutput } from './cli.mock.ts';

const io = useCapturedOutput();

describe('cli arguments', () => {
  it('prints usage for --help', async () => {
    expect(await run(['--help'])).toBe(0);
    expect(io.stdout()).toBe(USAGE);
  });

  it('rejects unknown flags with usage and exit code 2', async () => {
    expect(await run(['--nope'])).toBe(2);
    expect(io.stderr()).toContain("Unknown option '--nope'");
    expect(io.stderr()).toContain(USAGE);
  });
});
