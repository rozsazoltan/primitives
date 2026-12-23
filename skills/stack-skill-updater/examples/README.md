# Single-target refresh examples

These files are illustrative excerpts for a single controlled refresh of one maintained skill. They contain no installable `SKILL.md` or manifest; do not install or copy them into a skill directory.

- [before.md](single-target-refresh/before.md) shows a vague Vue router, unconditional state advice and duplicate non-HTTPS bibliography entries.
- [after.md](single-target-refresh/after.md) shows the narrow replacement and corrected sources.
- [evidence-report.md](single-target-refresh/evidence-report.md) fills the fields from [the report template](../assets/report.md) for that one-target change.

Use the [verification guide](../references/verification.md) to apply the same evidence separation to a real refresh. For a real maintained package, run its read-only checker from the repository root after approval:

```bash
node skills/stack-skill-updater/scripts/check-package.mjs vue
```

Replace `vue` with the one approved target from the supported list. The checker refuses synchronized or unknown packages and symlinked roots, and never fetches URLs, executes code or writes files.

## Limits

The paired excerpts are deterministic reading material, not live target files. They do not demonstrate network checks, bookmarks, source authority, example execution or APM installation. The report records what was checked and what was skipped; a passing structural checker cannot prove that guidance is current or correct. Do not install dependencies, run setup scripts or write through links outside the approved package.
