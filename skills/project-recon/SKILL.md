---
name: project-recon
description: "Use before changing an unfamiliar repository or monorepo: statically map packages, languages, frameworks, package managers, workspace hints and test-runner signals, then route to relevant specialist skills without executing project code."
---

# Project reconnaissance

Use this skill before touching an unfamiliar repository or monorepo, during triage, or when deciding which specialist skills to load. It produces a bounded, read-only static map. It does not prove runtime behavior or grant permission to run anything.

## Map a repository

1. From the target repository root, run the bundled scanner in JSON mode:
   `node skills/project-recon/scripts/map-monorepo.mjs --root . --json`
   If this skill is installed elsewhere, run its `scripts/map-monorepo.mjs` with `--root` pointing at the target directory. Use `--help` for flags; `--max-depth` accepts 1-8 and defaults to 4. Markdown is the default without `--json`.
2. Inspect the output: repository summary, package managers, workspace hints, package records, languages, frameworks, test runners, safe test-script names, signals, recommendations, warnings and limits.
3. Treat the map as hints, not proof. Open only selected, relevant manifests and config files to verify uncertain, conflicting, malformed, truncated or high-impact signals. Check `limits.truncated`, warnings and skipped symlinks.
4. Load only the relevant related skill packages and references for the confirmed task. Consider `architecture-designer` when multiple runtime families or multiple packages need cross-boundary decisions.

## Safety and limits

- Never treat the static map as proof or as permission to run project commands. Do not execute package scripts, project code, configs or tests during reconnaissance.
- The scanner is read-only: no writes, installs, network access or command execution. Do not wrap it in commands that change the repository.
- Never follow project symlinks or read `.env*`, credential/key files, lockfile contents, source files or arbitrary text. Only whitelisted manifest fields and config filenames or existence are inspected; symlinks are skipped and counted.
- Keep paths relative to the scan root and never paste secrets, absolute paths or raw script command values into notes. Printed labels are sanitized; still review before sharing.
- Bounds: maximum depth 4 (validated 1-8), 10,000 entries, 250 manifests and 256 KiB per manifest. Trust `limits.truncated` and warnings when the map is incomplete.

## Read next

- Signal-to-skill mapping, false positives/negatives, precedence and verification: [references/detection-rules.md](references/detection-rules.md)
- JSON and Markdown output schema, safe fields and limits: [references/output-schema.md](references/output-schema.md)
- Official workspace, package-manager and test-runner sources: [references/sources.md](references/sources.md)

## Related skills

`laravel`, `vue`, `rust`, `javascript-typescript`, `vitest`, `pestphp`, `rust-testing`, `architecture-designer`.
