# Reading-list example package

This is the runnable Node ESM package and CLI explained in [the worked guide](../references/examples.md). It is an illustrative package, not a production API client. The pinned toolchain was exercised on Node 26.15.0 with TypeScript 6.0.3; [package.json](package.json) records the declared runtime range and the reason for that TypeScript pin.

## Files

- Configuration: [package.json](package.json), [tsconfig.json](tsconfig.json), [tsconfig.build.json](tsconfig.build.json), [jsconfig.json](jsconfig.json), [eslint.config.js](eslint.config.js), [vitest.config.ts](vitest.config.ts)
- TypeScript source: [domain.ts](src/domain.ts), [parse.ts](src/parse.ts), [client.ts](src/client.ts), [sync.ts](src/sync.ts), [index.ts](src/index.ts), [cli.ts](src/cli.ts)
- Plain JavaScript variant: [parse.js](src/parse.js)
- Tests: [parse.test.ts](test/parse.test.ts), [client.test.ts](test/client.test.ts), [cli.test.ts](test/cli.test.ts), [sync.test.ts](test/sync.test.ts), [parse-js.test.js](test/parse-js.test.js)

## Verify without installing

From the skill root, pass an existing dependency directory; the script copies this package to scratch and links those dependencies read-only:

```bash
node scripts/verify-examples.mjs --node-modules /path/to/node_modules
```

It runs type-check, JavaScript variant type-check, lint, format check, Vitest, build, a clean consumer import/type check through `exports`, and a CLI usage smoke check. It never installs packages, uses the network, or writes inside this skill. Add `--keep` to retain the scratch directory for inspection.

To run the package manually, copy this directory outside the installed skill, install its pinned dependencies in the copy, and run the scripts in [package.json](package.json). Do not install or build inside an installed skill.

## Boundaries

The response reader caps streamed bytes at 1 MiB, cancels on timeout or decode failure, and validates parsed JSON at runtime; match the cap to the endpoint contract. The client accepts an injected `fetch` and does not prove a live backend. Synchronization keeps delivery retry identity separate from independent observations and flags disputed totals for review. The verifier links the built package rather than installing a packed tarball, so a release pipeline still needs a packed-artifact consumer check.
