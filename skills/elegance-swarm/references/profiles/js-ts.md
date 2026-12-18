# JS/TS profile

## Check hints

Use the repository's existing package scripts/tools (for example `pnpm test`, `tsc --noEmit`, ESLint) and never install packages.

## Inspect

- Dead private helpers, unreachable local code, duplicated logic with identical behavior and comments that merely restate a line.
- Redundant local complexity, unused local imports proven by tooling, and small simplifications that keep types and runtime behavior identical.

## Protect

- Public/exported API, React/Vue hooks and component contracts, type definitions, error handling, validation, security and accessibility behavior are never auto-changed.
- Preserve JSDoc/TSDoc that documents public APIs, types, deprecations, invariants or non-obvious behavior.
- Do not rename exports, props, events, route names or shared utilities automatically; misleading local names need confirmation.
- Tests covering edge/regression/security/accessibility cases stay; duplicate test removal needs confirmation.
- `package.json`, lockfiles and `node_modules` are handled by `deps-js` / excluded.
