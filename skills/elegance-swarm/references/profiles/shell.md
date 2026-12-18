# Shell profile

## Check hints

Use existing `shellcheck` and `shfmt -d` when installed; skip if absent. Never install binaries during cleanup.

## Inspect

- Dead private functions, duplicated local setup blocks that can be removed or simplified without changing exit behavior, and obviously stale comments.
- Small readability deletions inside a single script that preserve quoting, word splitting, pipes and status handling.

## Protect

- Preserve strict-mode settings, quoting, `set -e`/`pipefail` semantics, traps, cleanup handlers, umask, portability notes and commands whose ordering matters.
- Keep comments explaining platform differences, workarounds, destructive operations and security-sensitive handling.
- Scripts used as public entry points, shebangs, file permissions and shared helper APIs are never auto-changed in broad ways.
- Do not rename functions or variables for style; rename only misleading local names with confirmation.
- Avoid `shfmt`/formatter rewrites unless the repository explicitly uses them.
