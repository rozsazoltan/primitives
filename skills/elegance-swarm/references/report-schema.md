# Report schema

Inspectors write one JSON object per file into `.elegance-swarm/runs/<run>/findings/`. The orchestrator may combine duplicates after validation, but the original files stay as evidence.

## Finding JSON

```json
{
  "id": "js-ts-001",
  "profile": "js-ts",
  "category": "dead-code",
  "risk": "auto",
  "decision": "apply",
  "file": "src/legacy.js",
  "line": 12,
  "summary": "Remove unused private helper.",
  "evidence": [
    "Search found no references in src/ or tests/.",
    "The function is not exported."
  ],
  "rationale": "Mechanical removal inside one private module; behavior does not change.",
  "issue": null
}
```

Required fields and allowed values:

| Field | Rule |
| --- | --- |
| `id` | Non-empty string, unique within the run. |
| `profile` | One of `profiles.json` keys (for example `rust`, `php`, `css`, `shell`, `powershell`, `js-ts`, `vue`, `deps-js`, `deps-php`, `deps-rust`, `general`). |
| `category` | `dead-code`, `duplicate`, `naming`, `comment`, `test`, `complexity`, `dependency` or `design-review`. |
| `risk` | `auto`, `confirm` or `never`. |
| `decision` | `apply`, `confirm`, `keep` or `issue`. |
| `file` | Repository-relative POSIX path (no absolute path, no `..`). Use the manifest path for dependency findings. |
| `line` | Positive integer (optional when the finding is file-wide). |
| `summary` | One-line description of the finding or proposed change. |
| `evidence` | Non-empty array of concrete strings: search results, git history, command output, code references. No speculation. |
| `rationale` | Why this decision and risk are appropriate. |
| `issue` | Required when `decision` is `issue`; otherwise optional/null. |

Decision rules enforced by `validate-findings.mjs`:

- `decision: "apply"` is a proposal, not proof of execution. It requires `risk: "auto"` and a matching non-test source profile outside excluded paths. Only `dead-code`, `comment` and `complexity` qualify.
- `decision: "confirm"` requires `risk: "confirm"`.
- `decision: "issue"` requires an `issue` object with non-empty `title`, `reason`, `suggestedAction` and `verification` strings:
  ```json
  {
    "title": "Review unused dependency left-pad-demo",
    "reason": "Removal changes install/runtime behavior and the lockfile.",
    "suggestedAction": "Confirm runtime usage and remove in a dedicated dependency change.",
    "verification": "Run full tests, build and production smoke check."
  }
  ```
- `decision: "keep"` documents intentionally preserved code (for example a valuable comment or test) so future runs do not re-flag it blindly.

## Output files

`report.mjs <run-dir>` writes:

- `report.md`: summary counts, scope, proposed edits, confirmation requests, kept items, issues and check hints. Each finding must reference a file in `scope.changedFiles`.
- `issues.md`: human-readable issue drafts with file, profile, risk, evidence, reason and suggested action.
- `issues.json`: machine-readable array of the same issue drafts for approval or tracker creation.

The report must make clear what changed, what was skipped, what stayed and what needs review. Issue drafts are not automatically created in an external tracker.
