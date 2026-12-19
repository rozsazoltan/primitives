# General profile

Use for cross-cutting or documentation-only findings that do not belong to one language profile. The orchestrator may assign `profile: "general"` when validating such findings.

- Find duplicated explanations, stale cross-references, contradictions between docs and code, and small dead links or obsolete examples.
- Preserve why/constraints/security/accessibility/license/public API documentation; never rewrite prose for style alone.
- Product-facing behavior, API contracts, security and migration notes are `never` or `issue`, not auto edits.
- Stop and draft an issue when the catch-all finding needs design judgment, ownership confirmation or a broader documentation pass.
