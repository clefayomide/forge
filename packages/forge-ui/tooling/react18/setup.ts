import { registerHooks } from 'node:module';
import { pathToFileURL } from 'node:url';

// Packages that Node loads itself (React DOM, Base UI's CommonJS dependencies)
// ignore Vite's aliases, so `react` and `react-dom` are redirected here too.
// Resolving from this package's root finds the `react-18`/`react-dom-18` aliases.
const forgeUiRoot = pathToFileURL(`${import.meta.dirname}/../../`).href;

registerHooks({
  resolve(specifier, context, nextResolve) {
    const redirected = specifier.replace(/^(react|react-dom)(?=$|\/)/, '$1-18');

    if (redirected === specifier) return nextResolve(specifier, context);

    return nextResolve(redirected, { ...context, parentURL: forgeUiRoot });
  },
});

// Fails the run if the redirect stops applying, so a passing React 18 run
// always means the components really rendered with React 18.
const { version: reactVersion } = await import('react');
const { version: reactDomVersion } = await import('react-dom');

if (!reactVersion.startsWith('18.') || !reactDomVersion.startsWith('18.')) {
  throw new Error(
    `Expected React 18, got react ${reactVersion} and react-dom ${reactDomVersion}.`,
  );
}
