import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import type { ApiSource } from '../../api-docs/types.ts';

import { generate } from '../index.ts';

const source: ApiSource = {
  exportNames: ['Badge', 'Dialog', 'useTheme'],
  render: (names) => names.map((n) => `API of ${n}`).join('\n'),
};

let skillsDir: string;
const skillPath = (name: string) => join(skillsDir, name, 'SKILL.md');

function writeSkill(name: string, text: string) {
  mkdirSync(join(skillsDir, name), { recursive: true });
  writeFileSync(skillPath(name), text);
}

beforeEach(() => {
  skillsDir = mkdtempSync(join(tmpdir(), 'forge-skills-'));
  writeSkill(
    'forge-badge',
    '# Badge\n\n<!-- forge:api:start Badge -->\nold\n<!-- forge:api:end -->\n',
  );
  writeSkill(
    'forge-dialog',
    '<!-- forge:api:start Dialog.Root Dialog.Popup -->\n<!-- forge:api:end -->\n',
  );
});

afterEach(() => rmSync(skillsDir, { recursive: true, force: true }));

describe('API section generation', () => {
  it('writes the API sections and reports what changed', () => {
    const result = generate({ skillsDir, source, check: false });

    expect(result.changed).toEqual([
      skillPath('forge-badge'),
      skillPath('forge-dialog'),
    ]);
    expect(readFileSync(skillPath('forge-badge'), 'utf8')).toContain(
      'API of Badge',
    );
    expect(generate({ skillsDir, source, check: false }).changed).toEqual([]);
  });

  it('only reports drift in check mode', () => {
    const before = readFileSync(skillPath('forge-badge'), 'utf8');

    expect(generate({ skillsDir, source, check: true }).changed).toHaveLength(
      2,
    );
    expect(readFileSync(skillPath('forge-badge'), 'utf8')).toBe(before);
  });

  it('reports exports that no skill documents, counting namespace parts', () => {
    expect(generate({ skillsDir, source, check: true }).undocumented).toEqual([
      'useTheme',
    ]);
  });

  it('names the skill file when a section cannot be generated', () => {
    writeSkill(
      'forge-broken',
      '<!-- forge:api:start Missing -->\n<!-- forge:api:end -->\n',
    );
    const failing: ApiSource = {
      ...source,
      render: () => {
        throw new Error('Missing is not exported');
      },
    };

    expect(() => generate({ skillsDir, source: failing, check: true })).toThrow(
      `${skillPath('forge-badge')}: Missing is not exported`,
    );
  });

  it('names the skill file when a marker is malformed', () => {
    writeSkill('forge-broken', '<!-- forge:api:start Broken -->\nno end\n');

    expect(() => generate({ skillsDir, source, check: true })).toThrow(
      `${skillPath('forge-broken')}: an API start marker has no end`,
    );
  });
});
