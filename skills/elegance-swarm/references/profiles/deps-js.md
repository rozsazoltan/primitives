# JS dependency manifest profile

## Scope

Inspects `package.json` only. Lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `npm-shrinkwrap.json`) are excluded and never hand-edited.

## Inspect

- Duplicate scripts that can be proven equivalent, stale metadata fields or clearly unused direct dependencies with concrete evidence (static import/config search and package manager context).
- Misleading dependency placement (`dependencies` vs `devDependencies` vs `peerDependencies`) and duplicate entries.

## Protect

- All dependency, script, bin, export, workspace, engine and package-manager field changes are `confirm` or `issue`; removing/upgrading a dependency is never `auto`.
- Remove an unused dependency only after confirming runtime, dynamic import, config, build, CLI and publishing usage; use an issue draft with verification steps when uncertain.
- Never edit lockfiles, install packages, change package-manager versions or upgrade dependencies during cleanup.
- Do not remove lifecycle/security scripts or change `exports`/`files` without confirmation.
