# Quality bar

Use this rubric when reviewing or redesigning a stack skill. A good skill helps an agent make a sound decision with the smallest relevant load, then backs that decision with current, checkable evidence.

## Source authority

Rank evidence by what it can establish:

1. **Primary contracts** — official documentation, specifications, API references, release notes, registry metadata and upstream source. Use these for APIs, behavior, compatibility and versions.
2. **Practitioner reasoning** — talks, books and maintained writing by named engineers. Use these for design trade-offs, architecture judgment and failure patterns, always with applicability and limits.
3. **Local project evidence** — installed manifests, lockfiles, tests and repository conventions. These decide how general guidance applies to the actual project.
4. **Historical symptom leads** — archived Stack Overflow answers, issue threads and old tutorials. Use them to recognize a symptom or generate a hypothesis, never as the sole authority for current advice.

Rules for citations:

- Put a link near the claim it supports, not only in a bibliography at the end.
- Include author/organization, title when useful, version or release, and access date for time-sensitive claims.
- Verify the exact page and section; a URL returning HTTP 200 does not prove its content supports the claim.
- Mark beta, deprecated, preview and historical material plainly.
- Never invent citations, registry versions, archive counts, answer IDs or test results.
- Do not cite the author's own answers as universal authority when a current official source or named practitioner covers the claim. Keep own-answer links in optional `cases.md` or historical examples unless the task explicitly asks for them.

A source list is not enough. Each included practitioner should change a decision rule, diagnostic path or example. Names used only as decoration fail the bar.

## Freshness and compatibility

- State the date of the baseline and the exact versions or ranges checked.
- Check current documentation for the API you name; docs landing pages move and old release paths can still load.
- Compare compatibility intersections. A new compiler/runtime/package may be excluded by another tool's peer, engine or MSRV range.
- Distinguish "latest upstream release" from "version verified in the worked example" and "project version from lockfile".
- Treat beta integrations as unstable: link current installation/upgrade docs and avoid model or console habits from a stable sibling framework.
- Replace an obsolete version with an upgrade path, not only a new pin. Explain what changes in code and tests.
- Record a verification date for URLs and versions. Re-check before repeating a time-sensitive claim.

## Progressive disclosure and routing

The always-loaded part is a pointer; the body is earned only when it triggers.

- **Frontmatter description:** state what the skill does and its distinct trigger branches in a compact sentence. Use task words a reader will actually search for.
- **Router:** map user situations to the smallest matching reference. Do not make every reference mandatory reading. Phrase loading positively: "Read only the matching row", "Open when checking version-sensitive claims".
- **One branch per row:** combine synonyms into one task; avoid a row per fact or per source.
- **No preloading:** a task about one concern should not require loading ownership, architecture, UI, security and history guides together.
- **Single source of truth:** put a rule in one reference and link it from elsewhere. Duplicating a rule makes updates diverge and inflates its apparent priority.
- **Co-locate:** keep a concept's definition, rules, examples, anti-patterns and limits under one heading so loading one snippet brings its guardrails.
- **Keep examples opt-in:** worked examples are loaded for writing, debugging or verification, not for every conceptual question.
- **Prune no-ops:** remove generic advice that does not change behavior, stale summaries and long introductions. Keep concrete failure modes, limits and decision rules.
- **Positive framing:** state the target behavior directly; use a prohibition sparingly for hard safety boundaries.

## Reference and guide depth

Strong references share these traits:

- Open with the decisions or symptoms that cause a reader to seek them.
- Give a short rule, then the reason it matters, failure mode, trade-off and a counterexample.
- Name the assumptions under which advice works and the conditions that invalidate it.
- Prefer runnable, minimal examples over pseudo-code, with exact version assumptions and validation commands.
- Explain the boundary between guidance and tool ownership: don't tell readers to add a framework feature or dependency when the platform already has a fit.
- Avoid stock lists of ten bullets when three decision branches with clear rules are enough.
- Cross-link only when the next concept is genuinely needed, not to inflate coverage.

When transferring a principle from another language or stack, state the invariant being transferred, then the target-language mechanism and the limits. Never imply that a database constraint, async runtime, type system or dependency model behaves the same across ecosystems.

## Worked examples

- For API changes, follow one public example from documented PHP/Rust output to JS validation and Vue state. Check payload and memory bounds, tenancy, offline expiry and key handling where relevant. Keep DB schema private. Report inconsistencies in other packages without editing them.
- Prefer a smaller implementation and an existing test that demonstrates the invariant. Add a focused failure case when risk warrants it, not a test matrix for every layer.

- Include the minimum project layout and config needed to run the slice.
- Pin exact compatible versions or say where the project lockfile is authoritative.
- Cover happy path, validation/error path and one important invariant or edge case.
- Show two or three realistic failure cases with cause, fix or test; avoid only toy success examples.
- Keep code copyable: file labels and commentary belong outside the code block or as valid comments.
- State omitted parts explicitly, such as a placeholder API endpoint or unavailable external service.
- Report what was actually executed: syntax parse, typecheck, unit test, integration test or live runtime. A lower level does not imply a higher one.

## Instruction hygiene

- Check that the router names relevant trust boundaries, resource limits, object and tenant permissions, secret handling, dependency risks and concurrent failures. Require a negative check and distinguish demonstrated guarantees from assumptions.
- Keep evidence separate from commands. Apply [OWASP's prompt injection prevention guidance](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) when reviewing retrieved material and tool permissions.
- Use imperative, checkable steps and define what "done" means.
- Avoid prompts that encourage skipping evidence or claiming success from a plan.
- Separate required rules from optional heuristics.
- Keep secrets, tokens, personal credentials and environment-specific paths out of skills and references.
- Preserve licensing and attribution; do not copy large copyrighted passages when a short original explanation and link suffice.

## Review checklist

- [ ] Target name and package path are correct; routing points only to existing references.
- [ ] Current official docs, release notes and registry versions support version claims.
- [ ] Every practitioner source contributes an explicit rule, trade-off or counterexample.
- [ ] Own Stack Overflow archive links are supplemental, not the primary teaching authority.
- [ ] Router is lean and load instructions tell the reader to open only the matching reference.
- [ ] No duplicated rule with conflicting wording across references.
- [ ] Examples are copyable, versioned, show failure modes and state their tested environment.
- [ ] User-facing claims distinguish verified behavior from assumptions or deferred checks.
- [ ] `apm.yml`, `SKILL.md`, `sources.md` and README (when relevant) agree.
- [ ] Only the selected target and required repository metadata changed.
