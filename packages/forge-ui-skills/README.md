# @victorolorunfemi/forge-ui-skills

Agent skills and rules for [`@victorolorunfemi/forge-ui`](../forge-ui), with a zero-dependency installer.

```sh
npx @victorolorunfemi/forge-ui-skills
```

Run it from the root of an app that uses Forge UI. It:

- copies the Forge UI skills (`use-forge-ui` and one `forge-<component>` skill per component) into `.claude/skills/`;
- adds the design-system rules to `AGENTS.md`, inside a `<!-- forge-ui-skills:start -->` … `<!-- forge-ui-skills:end -->` section;
- creates `CLAUDE.md` containing `@AGENTS.md`, only if there is no `CLAUDE.md` yet.

It never changes anything outside its own skill folders and that one section, so it coexists with `@victorolorunfemi/shared-frontend-skills` and with your own rules. Running it again updates Forge's files and leaves everything else alone.

## Options

| Option          | Effect                                                                                       |
| --------------- | -------------------------------------------------------------------------------------------- |
| `--dry-run`     | Print what would change without writing anything                                             |
| `--dir <path>`  | Install into another directory (default: the current one)                                    |
| `--force`       | Replace a Forge skill folder that was edited after install, or one Forge didn't install      |
| `--contributor` | Also install contributor skills such as `forge-add-component` (only from the Forge monorepo) |

Each installed skill folder holds a `.forge-ui-skills` file recording what was installed, so local edits are detected and kept unless you pass `--force`.

## Maintaining the skills

- Component skills live in `skills/forge-<component>/SKILL.md`. Their API sections are generated from forge-ui's types: run `pnpm nx run forge-ui-skills:generate-api`, and `check-api` (also part of `test`) fails when they are out of date.
- Contributor skills live in `contributor/` and are not published.
- After changing a skill, refresh this repo's own copies with `node packages/forge-ui-skills/dist/cli.js --contributor` from the workspace root.
