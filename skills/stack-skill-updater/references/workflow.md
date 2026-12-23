# Updater workflow

Use this runbook for one target skill. A run is complete only when the evidence, changed files, validation results and limits are recorded in the final report.

## 1. Select one target and inspect state

Target slugs map directly to package folders:

| Target | Package |
| --- | --- |
| `laravel` | `skills/laravel/` |
| `vue` | `skills/vue/` |
| `rust` | `skills/rust/` |
| `javascript-typescript` | `skills/javascript-typescript/` |
| `architecture-designer` | `skills/architecture-designer/` |
| `vitest` | `skills/vitest/` |
| `pestphp` | `skills/pestphp/` |
| `rust-testing` | `skills/rust-testing/` |
| `project-recon` | `skills/project-recon/` |

- If the request names several targets, confirm which one comes first and run this workflow for that target only. Return the report before starting another target as a new pass.
- Reject unknown targets and explain the supported set. Do not silently substitute a similar skill.
- Check the current branch, worktree and local changes. Preserve unrelated edits and never reset, discard or commit them.
- If the target or desired result is ambiguous, ask before editing. An audit request permits findings, not rewrites.
- Set the write boundary to the selected `skills/<target>` in the approved checkout. Inspect the package root and its ancestors first. Stop if a link redirects the package elsewhere. A second package, archive or repository-level file needs separate approval.
- Check link containment as in step 5 before opening package files. Read only `<target>/apm.yml`, `<target>/SKILL.md` and the names/headings of its references. Open task-specific references after choosing the likely load path, not all at once.

**Done when:** one target is named, its package state is understood and the write scope is clear.

## 2. Frame the refresh question

Write a short internal brief (and include its outcome in the final report):

- **Baseline:** target package version/date and versions currently claimed.
- **Trigger:** a reported failure, an announced release, a stale recommendation, a missing topic or a general freshness pass.
- **Acceptance:** which claim should become true, where it belongs, and which kind of evidence can establish it.
- **Exclusions:** unrelated rewrites, upgrades to applications, other targets and external services.

Classify the work before collecting sources:

1. **Version drift** — dependency, runtime, language, API, registry or compatibility range changed.
2. **Correctness defect** — an example, diagnosis or claim is wrong under stated conditions.
3. **Knowledge gap** — a recurring decision or implementation pattern lacks a route, explanation or example.
4. **Discovery defect** — the right material exists but its description or pointer fails to trigger it.
5. **Source defect** — a link, attribution, publisher page or citation no longer supports the claim.

Keep fixes scoped to the observed defect. General freshness passes may improve more than one reference, but still within one target and with evidence for each change.

**Done when:** the scope fits into verifiable claims and unresolved questions are listed.

## 3. Collect current evidence

Follow [source-map.md](source-map.md) for starting points and [quality-bar.md](quality-bar.md) for the standard.

- Fetch official docs, API references, release notes and upgrade guides from the current version that applies to the target ecosystem. Record the access date and version.
- Read exact sections for changed claims. A search result, cached snippet or landing page is a lead, not proof.
- Check registry metadata and manifests for compatibility: peer ranges, engine ranges, MSRV, edition, PHP/Pest support and tool versions. Compare the intersection, not the newest version of every package independently.
- Read relevant practitioner writing for design trade-offs. Extract the problem, reasoning, conditions and counterexamples; do not copy prose or convert a dated opinion into a general rule.
- Use the repository Stack Overflow archive only as optional symptom history. If it supplies a teaching case, verify the technical claim against current primary sources and label version-specific or historical advice. Do not add invented answer IDs or alter archive snapshots.
- Resolve conflicts in favor of current official contracts for APIs, and explain where practitioner judgement differs. If a conflict cannot be resolved, ask the user before writing a recommendation.

**Done when:** every proposed change has a traceable source or a clearly labeled local judgement, with version applicability.

## 4. Design the smallest coherent change

Decide the file placements before editing:

- **Router (`SKILL.md`)**
  - Put task triggers in the frontmatter description and in the routing table.
  - Keep the routing table to distinct decisions, not one row per paragraph.
  - State that the reader should open only the matching reference. Do not duplicate detailed rules in the router.
  - Update task tables and cross-references when a reference is renamed, split or added.
- **References**
  - Keep each concept with its rules, failure modes and limits under one heading.
  - Put task-specific procedures, examples and reference material in their own files, linked from the router.
  - Keep one authoritative location for a rule. Replace duplicated statements with a link.
  - Keep upgrading guidance date-aware; separate current API from removed or beta API.
- **Sources**
  - Maintain the target's `references/sources.md` as its verified bibliography.
  - Add the exact pages used for changed advice; mark historical or beta sources.
  - Prefer primary sources beside the claim; do not add a citation solely for appearance.
- **Examples**
  - Make examples complete enough to copy into the stated project layout. Label omitted code instead of using unexplained ellipses.
  - Pin a compatible version set only where it was tested or its metadata checked; keep the package/lockfile versions inspectable.
  - Update commands, expected output, failure cases and upgrade notes together.
- **Package metadata**
  - Update `apm.yml` when the skill description or package scope changes.
  - If the package list, install command or external description changed, propose the exact `README.md` edit and apply it only with separate approval.

Avoid turning the target into a textbook. Add depth when it changes a decision, diagnoses a failure or demonstrates a pattern that a reader can actually apply.

**Done when:** the proposed edit list is minimal, routing and reference ownership are explicit, and no unrelated feature is included.

## 5. Make and inspect the edits

- Follow the repository's nearest instructions and existing conventions.
- Use targeted edits; preserve existing comments, structure, line endings and unrelated sections.
- Immediately before each write, resolve the destination and all existing parents, including those of new files. Check containment by path components, not string prefix. For a separately approved file, require that exact destination. Stop on dangling links, cycles, ambiguous paths or escapes; report the path without reading or editing the outside target. For an in-scope link, edit through it and verify the link and destination are unchanged.
- Keep the target package self-contained: no broken relative links, no unexplained external context, no missing reference rows.
- If a newly added source URL cannot be verified, do not present it as verified. Use a different primary page or record the limitation explicitly.
- After edits, read the modified files and inspect the actual diff. Confirm that no second target, archive file or unrelated path changed.

**Done when:** all changed files have been reviewed and every intended reference is present.

## 6. Validate proportionately and report

Use [verification.md](verification.md). Start with cheap structural checks, then run the narrow target example/typecheck/test path. Re-run checks affected by later edits. Record exact commands, exit statuses, log locations when scratch work is used, and the environment.

For example refresh evidence:

- Markdown links, frontmatter and code fences resolve in the target.
- Added primary URLs were fetched and relevant content read; access failures are called out.
- Code snippets compile, typecheck or run in the stated environment; syntax-only checks are labeled as such.
- APM package install test runs in a disposable project if metadata or routing changed and APM is available.

Do not claim production, runtime, browser or cross-OS verification from a syntax or unit check. Finish with the concise report fields in [verification.md](verification.md) and stop before any commit, push or new target unless separately requested.

**Done when:** the report separates verified outcomes from skipped checks and remaining risks.
