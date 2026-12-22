---
name: stack-skill-updater
description: Use when refreshing or upgrading one of the repository's maintained stack skills (laravel, vue, rust, javascript-typescript, architecture-designer). Focuses on one target per run, verifies primary sources and compatible versions, and keeps routers lean and references on demand.
---

# Stack Skill Updater

Refresh one maintained stack skill from current evidence without turning its router into a manual. This skill updates a skill package under `skills/`; it does not upgrade an application.

Baseline: 2026-12-22. The maintained targets are `laravel`, `vue`, `rust`, `javascript-typescript` and `architecture-designer`. Always determine the target and its installed/current baseline before advice.

## Core stance

- Update **one target skill per pass**. If several are named, complete one and report before starting another separate pass. Never edit several targets interleaved.
- Use current official docs, release notes and compatible registry metadata for contracts and versions. Use named practitioners for design trade-offs and apply their reasoning with explicit limits.
- Treat the repository's Stack Overflow archive as optional historical symptom material, not authority. Never fabricate archived cases or answer links.
- Keep `SKILL.md` a lean decision router. Put task detail, worked examples and references behind specific pointers and load only the matching file.
- Preserve unrelated work and user changes. Publishing, commits and dependency installs need separate authorization.

## Choose the load path

Read only the references needed for this pass. Do not preload the target package.

| Need | Read |
| --- | --- |
| Run a complete refresh from target selection to report | [references/workflow.md](references/workflow.md) |
| Judge source quality, routing, depth and example reliability | [references/quality-bar.md](references/quality-bar.md) |
| Starting official documentation, practitioners and drift traps | [references/source-map.md](references/source-map.md) |
| Choose checks, interpret evidence and report limits | [references/verification.md](references/verification.md) |
| Target API rules and examples | Target `skills/<target>/SKILL.md` and its matching reference |

## Working loop

1. Name the one target, inspect the worktree and read its `apm.yml`, `SKILL.md` and reference list. Ask if the target or requested outcome is ambiguous.
2. State the refresh question and evidence needed. Use [workflow.md](references/workflow.md) to keep the pass scoped.
3. Check current primary sources, release/version intersections and relevant practitioner guidance from [source-map.md](references/source-map.md).
4. Change the smallest set of files. Keep the router trigger sharp and the detail in one authoritative reference; update examples, citations and upgrade notes together.
5. Run focused checks from [verification.md](references/verification.md), inspect the actual files and report what passed and what remained unverified.

## Non-negotiables

- Do not mix two targets, two refreshes or an application upgrade into one pass.
- Do not copy an old answer, blog snippet or version pin without checking its current applicability.
- Do not present a practitioner's preference as a universal rule; record context, counterexample or limit.
- Do not install dependencies globally or outside an approved isolated scratch project.
- Do not silently rewrite unrelated content, archive files, Git history or planning files.
- Do not claim a command, install, test or link check succeeded without observed evidence.

## Verification gate

Before reporting a target as refreshed, confirm the relevant checks are recorded, the router points only to existing files, changed examples were tested as far as current tools allow, and limitations are explicit. Stop if a source conflict or destructive action needs user judgment.

Use [verification.md](references/verification.md) for the full evidence levels and report format.
