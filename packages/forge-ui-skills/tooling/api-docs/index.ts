// Builds the API reference for component skills from forge-ui's own types,
// with react-docgen-typescript (the same docgen Storybook uses for controls).
import { dirname } from 'node:path';
import docgen from 'react-docgen-typescript';
import ts from 'typescript';

import type { ApiSource, ApiSourceOptions } from './types.ts';

type ComponentDoc = ReturnType<typeof docgen.parse>[number];
type PropItem = ComponentDoc['props'][string];

/** DOM and React attributes are left out: the table documents what Forge and Base UI add. */
function isOwnProp(prop: PropItem): boolean {
  const declarations = prop.declarations ?? [];
  return !(
    declarations.length > 0 &&
    declarations.every((d) =>
      d.fileName.includes('/node_modules/@types/react/'),
    )
  );
}

function code(text: string): string {
  return `\`${text.replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim()}\``;
}

function typeOf(prop: PropItem): string {
  const { name, value } = prop.type as { name: string; value?: unknown };

  if (name === 'enum' && Array.isArray(value)) {
    const members = (value as { value: string }[]).map((v) => v.value);
    // TypeScript keeps number literal unions in an internal order
    // (`5 | 3 | 4 | 1 | 2 | 6`), so those are sorted; string unions keep
    // their declared order.
    const numeric = members.every((m) => /^-?\d+(\.\d+)?$/.test(m));

    return (
      numeric ? members.sort((a, b) => Number(a) - Number(b)) : members
    ).join(' | ');
  }

  return name;
}

function renderComponent(doc: ComponentDoc): string {
  const props = Object.values(doc.props)
    .filter(isOwnProp)
    .sort((a, b) => a.name.localeCompare(b.name));

  const lines = [`### \`${doc.displayName}\``, ''];
  if (doc.description) lines.push(doc.description.trim(), '');

  if (props.length === 0) {
    lines.push('No props beyond the element’s own attributes.');
    return lines.join('\n');
  }

  lines.push(
    '| Prop | Type | Default | Description |',
    '| --- | --- | --- | --- |',
  );

  for (const prop of props) {
    const name = `${code(prop.name)}${prop.required ? ' (required)' : ''}`;
    const fallback = (prop.defaultValue as { value?: unknown } | null)?.value;
    const defaultValue = fallback === undefined ? '' : code(String(fallback));
    const description = prop.description.replace(/\s*\n\s*/g, ' ').trim();

    lines.push(
      `| ${name} | ${code(typeOf(prop))} | ${defaultValue} | ${description.replace(/\|/g, '\\|')} |`,
    );
  }

  return lines.join('\n');
}

function loadProgram(tsconfigPath: string): ts.Program {
  const config = ts.getParsedCommandLineOfConfigFile(
    tsconfigPath,
    {},
    {
      ...ts.sys,
      onUnRecoverableConfigFileDiagnostic: (d) => {
        throw new Error(ts.flattenDiagnosticMessageText(d.messageText, '\n'));
      },
    },
  );

  if (config === undefined) throw new Error(`cannot read ${tsconfigPath}`);

  return ts.createProgram({
    rootNames: config.fileNames,
    options: { ...config.options, noEmit: true },
    projectReferences: config.projectReferences ?? [],
  });
}

export function createApiSource(options: ApiSourceOptions): ApiSource {
  const program = loadProgram(options.tsconfigPath);
  const checker = program.getTypeChecker();
  const entry = program.getSourceFile(options.entry);

  if (entry === undefined) {
    throw new Error(`${options.entry} is not part of ${options.tsconfigPath}`);
  }

  const moduleSymbol = checker.getSymbolAtLocation(entry);
  const exports = moduleSymbol ? checker.getExportsOfModule(moduleSymbol) : [];
  const resolve = (symbol: ts.Symbol) =>
    symbol.flags & ts.SymbolFlags.Alias
      ? checker.getAliasedSymbol(symbol)
      : symbol;

  const values = new Map(
    exports
      .filter((s) => resolve(s).flags & ts.SymbolFlags.Value)
      .map((s) => [s.name, resolve(s)] as const),
  );

  const docs = docgen
    .withCompilerOptions(program.getCompilerOptions(), {
      propFilter: isOwnProp,
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      savePropValueAsString: true,
    })
    .parseWithProgramProvider(
      values.size === 0
        ? []
        : [
            ...new Set(
              [...values.values()].flatMap((s) =>
                (s.declarations ?? []).map((d) => d.getSourceFile().fileName),
              ),
            ),
          ],
      () => program,
    );
  // Indexed once so each lookup is O(1); the first doc for a name wins, as before.
  const docsByName = new Map<string, ComponentDoc>();
  for (const doc of docs) {
    if (!docsByName.has(doc.displayName)) docsByName.set(doc.displayName, doc);
  }

  /** `Dialog.Root` resolves through the `Dialog` namespace export. */
  function lookup(name: string): ts.Symbol | undefined {
    const [head = '', ...rest] = name.split('.');
    let symbol = values.get(head);

    for (const part of rest) {
      if (symbol === undefined) return undefined;

      const decl = symbol.valueDeclaration ?? symbol.declarations?.[0];
      if (decl === undefined) return undefined;

      symbol = checker
        .getTypeOfSymbolAtLocation(symbol, decl)
        .getProperty(part);
    }

    return symbol;
  }

  function renderSignature(name: string, symbol: ts.Symbol): string {
    const decl = symbol.valueDeclaration ?? symbol.declarations?.[0];
    const type = decl
      ? checker.typeToString(
          checker.getTypeOfSymbolAtLocation(symbol, decl),
          undefined,
          ts.TypeFormatFlags.NoTruncation,
        )
      : 'unknown';

    return [`### \`${name}\``, '', '```ts', `${name}: ${type}`, '```'].join(
      '\n',
    );
  }

  return {
    exportNames: [...values.keys()].sort(),
    render(names) {
      return names
        .map((name) => {
          // docgen treats any one-argument function as a component; only
          // PascalCase names are (hooks such as `useTheme` get a signature).
          const doc = /^[A-Z]/.test(name) ? docsByName.get(name) : undefined;

          if (doc) return renderComponent(doc);

          const symbol = lookup(name);

          if (symbol === undefined) {
            throw new Error(
              `${name} is not exported from ${options.entry.slice(dirname(options.tsconfigPath).length + 1)}`,
            );
          }

          return renderSignature(name, symbol);
        })
        .join('\n\n');
    },
  };
}
