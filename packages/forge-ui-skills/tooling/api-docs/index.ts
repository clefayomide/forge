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

/**
 * The members of every `as const` tuple of literals in the program's own
 * files (`['sm', 'md', 'lg'] as const`), written as docgen writes union
 * members (`"sm"`, `1`). Forge derives its unions from these tuples.
 */
function literalTuples(program: ts.Program): string[][] {
  const tuples: string[][] = [];

  const visit = (node: ts.Node) => {
    if (
      ts.isAsExpression(node) &&
      ts.isTypeReferenceNode(node.type) &&
      node.type.typeName.getText() === 'const' &&
      ts.isArrayLiteralExpression(node.expression)
    ) {
      const members = node.expression.elements.map((element) => {
        if (ts.isStringLiteral(element)) return JSON.stringify(element.text);
        if (ts.isNumericLiteral(element)) return element.text;
        return undefined;
      });

      if (members.every((m) => m !== undefined)) tuples.push(members);
    }

    ts.forEachChild(node, visit);
  };

  for (const file of program.getSourceFiles()) {
    if (!file.isDeclarationFile && !file.fileName.includes('/node_modules/')) {
      visit(file);
    }
  }

  return tuples;
}

/**
 * TypeScript lists a union's members in the order it first met each value,
 * so `"xs"` comes last when another tuple already used `"sm"`. A union with
 * the same members as an `as const` tuple follows that tuple; other number
 * unions are sorted; anything else is left as TypeScript gives it.
 */
function orderMembers(members: string[], tuples: string[][]): string[] {
  const same = tuples.find(
    (tuple) =>
      tuple.length === members.length &&
      members.every((member) => tuple.includes(member)),
  );

  if (same) return [...same];

  if (members.every((m) => /^-?\d+(\.\d+)?$/.test(m))) {
    return [...members].sort((a, b) => Number(a) - Number(b));
  }

  return members;
}

function typeOf(prop: PropItem, tuples: string[][]): string {
  const { name, value } = prop.type as { name: string; value?: unknown };

  if (name === 'enum' && Array.isArray(value)) {
    const members = (value as { value: string }[]).map((v) => v.value);

    return orderMembers(members, tuples).join(' | ');
  }

  return name;
}

function renderComponent(
  doc: ComponentDoc,
  tuples: string[][],
  title = doc.displayName,
): string {
  const props = Object.values(doc.props)
    .filter(isOwnProp)
    .sort((a, b) => a.name.localeCompare(b.name));

  const lines = [`### \`${title}\``, ''];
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
      `| ${name} | ${code(typeOf(prop, tuples))} | ${defaultValue} | ${description.replace(/\|/g, '\\|')} |`,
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
  const tuples = literalTuples(program);
  const entry = program.getSourceFile(options.entry);

  if (entry === undefined) {
    throw new Error(`${options.entry} is not part of ${options.tsconfigPath}`);
  }

  const moduleSymbol = checker.getSymbolAtLocation(entry);
  const exports = moduleSymbol ? checker.getExportsOfModule(moduleSymbol) : [];
  // Follows re-exports, and a shorthand property (`{ Root }` in a compound
  // component's object) to the value it names.
  const resolve = (symbol: ts.Symbol): ts.Symbol => {
    if (symbol.flags & ts.SymbolFlags.Alias) {
      return checker.getAliasedSymbol(symbol);
    }
    const declaration = symbol.valueDeclaration;
    if (declaration && ts.isShorthandPropertyAssignment(declaration)) {
      const value = checker.getShorthandAssignmentValueSymbol(declaration);
      return value ? resolve(value) : symbol;
    }

    return symbol;
  };

  // The parts of a compound component (`export const Dialog = { Root }`),
  // so their props are documented too. Members declared in node_modules
  // (React's own, on a forwardRef component) are left out.
  const namespaceParts = (symbol: ts.Symbol): ts.Symbol[] => {
    const decl = symbol.valueDeclaration;
    if (decl === undefined) return [];

    return checker
      .getTypeOfSymbolAtLocation(symbol, decl)
      .getProperties()
      .map(resolve)
      .filter((part) =>
        (part.declarations ?? []).every(
          (d) => !d.getSourceFile().fileName.includes('/node_modules/'),
        ),
      );
  };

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
              [...values.values()]
                .flatMap((s) => [s, ...namespaceParts(s)])
                .flatMap((s) =>
                  (s.declarations ?? []).map((d) => d.getSourceFile().fileName),
                ),
            ),
          ],
      () => program,
    );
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

  /**
   * The props doc for an exported component or a namespace part
   * (`Dialog.Root`): the doc of that name from the file that declares it,
   * since parts of different namespaces share names such as `Root`, and a
   * part can share a name with a top-level component (`Field.Label`,
   * `Label`).
   */
  function docFor(name: string): ComponentDoc | undefined {
    const symbol = lookup(name);
    if (symbol === undefined) return undefined;

    const target = resolve(symbol);
    const file = (
      target.valueDeclaration ?? target.declarations?.[0]
    )?.getSourceFile().fileName;
    const displayName = name.split('.').at(-1);

    return docs.find(
      (doc) => doc.displayName === displayName && doc.filePath === file,
    );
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
          const doc = /^[A-Z]/.test(name.split('.').at(-1) ?? '')
            ? docFor(name)
            : undefined;

          if (doc) return renderComponent(doc, tuples, name);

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
