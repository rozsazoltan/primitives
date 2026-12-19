# Safety rules

## Scope and exclusions

- Work only on files returned in the run's `scope.json`; never edit outside the scope.
- Never modify generated, vendored, minified or lockfile paths. The default exclusions include `.git/`, `node_modules/`, `vendor/`, `target/`, `dist/`, `build/`, `coverage/`, `.elegance-swarm/`, `.planning/`, lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `npm-shrinkwrap.json`, `composer.lock`, `Cargo.lock`), source maps, minified assets and `__generated__/`.
- Do not touch unrelated dirty changes in the working tree. Inspect `git status` before applying anything; if unrelated changes make the diff ambiguous, stop and report.
- Never install packages, tools or runtimes. Use only project-documented commands and already-installed tools. If a check is unavailable, record it as skipped.
- Never commit, push, open a PR, rewrite history, force-push or delete branches as part of this skill. Tracker issue creation requires explicit user approval.

## Comment and naming protection

- Keep comments protected by [principles.md](principles.md): why/invariants/workarounds/domain/security/accessibility/license/public docs/generated markers.
- Removal of a comment is `auto` only when it purely restates the immediate code and has no hidden value; uncertain cases are `keep` or `issue`.
- Renames are never automatic. A misleading name is at most `confirm`; public/exported API, wide call sites or style-only shortening must be `issue` drafts.
- Never abbreviate identifiers, reorder imports or reformat unrelated lines as part of a cleanup.

## Risk tiers and decisions

| Risk | Meaning | Allowed decisions |
| --- | --- | --- |
| `auto` | Mechanical, local, evidence-backed, behavior-preserving; covered by existing checks. | `apply`, `keep`, `issue` |
| `confirm` | Potentially useful cleanup that needs user approval (consolidation, rename, test removal, CSS selector, dependency manifest change, Vue component internals). | `confirm`, `keep`, `issue` |
| `never` | Must not be applied by the skill: public API, behavior, security/auth/accessibility/money, migrations, generated/vendor/lockfiles, dependency upgrades, broad rewrites. | `keep`, `issue` |

Automatic proposals require `risk: "auto"` and `decision: "apply"`. Only `dead-code`, `comment` and `complexity` qualify in matching non-test source files. A `confirm` decision requires `confirm` risk. Issue drafts require title, reason, suggested action and verification.

## Tests and verification

- Never delete or weaken tests automatically. Deleted test files are a guard-diff violation. Edge, regression, security, accessibility and money tests are always preserved.
- A duplicate-looking test is `confirm` or `issue`; prove identical intent and coverage before proposing removal.
- Require a green baseline before edits. Run targeted checks after every small batch; stop if checks fail.
- Use existing project commands; record the exact command and exit status in the report/logs.
- If changed files affect a profile with no available checks, prefer read-only review or `confirm`/`issue` over auto edits.

## Review issue policy

- All unresolved review items must be saved in the run as findings with `decision: "issue"` and rendered into `issues.md` / `issues.json`.
- Default to drafts only (`issuePolicy: "draft"`). Configuration cannot authorize external actions. Require explicit user approval, search for existing issues first, and never auto-close or edit existing issues.
- Issue drafts include: title, reason/why not applied, file/line, profile/category/risk, evidence, suggested action and verification needed.
- Do not lose a finding because it cannot be applied: skipped, kept and issue items all belong in the final report.

## Configuration

Optional `.elegance-swarm.json` in the repository root:

```json
{
  "base": "origin/master",
  "include": [],
  "exclude": [],
  "limits": { "maxFiles": 200 },
  "issuePolicy": "draft",
  "checks": []
}
```

- `base`: default comparison base when `--base` is not passed.
- `include` / `exclude`: extra glob patterns relative to repository root.
- `limits.maxFiles`: stop when the scoped change set is too large; narrow scope instead of truncating silently.
- `checks`: project-specific check commands; otherwise use discovered existing project checks.
- `issuePolicy`: `"draft"` by default; external issue creation needs approval.

## Artifacts

Runs live under `.elegance-swarm/runs/<timestamp>/`:

```text
scope.json
findings/*.json
report.md
issues.md
issues.json
```

Keep run artifacts out of version control (exclude `.elegance-swarm/`) and do not edit them by hand after validation except to append check logs.
