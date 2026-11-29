// Entry for the `generate-api` and `check-api` Nx targets:
//   node tooling/generate-api/main.ts [--check]
import { relative } from 'node:path';

import { defaultOptions, generate, PACKAGE_DIR } from './index.ts';

const check = process.argv.includes('--check');
const show = (file: string) => relative(PACKAGE_DIR, file);

let result;
try {
  result = generate(defaultOptions(check));
} catch (error) {
  console.error((error as Error).message);
  process.exit(1);
}

const problems = result.undocumented.map(
  (name) =>
    `${name} is exported from forge-ui/react but no skill documents it. Add it to an API marker in skills/forge-<name>/SKILL.md.`,
);
if (check) {
  // In check mode, a changed file is drift.
  problems.push(
    ...result.changed.map(
      (file) =>
        `${show(file)}: the API section is out of date. Run: pnpm nx run forge-ui-skills:generate-api`,
    ),
  );
} else if (result.changed.length === 0) {
  console.log('API sections are up to date');
} else {
  for (const file of result.changed) console.log(`updated ${show(file)}`);
}

for (const problem of problems) console.error(problem);
if (problems.length > 0) process.exitCode = 1;
