---
name: instruction-writing
description: Use when writing or editing always-loaded agent instructions such as AGENTS.md, CLAUDE.md, global instruction fragments, or system prompt text. Applies writing-for-agents and an instruction-specific review checklist.
---

# Instruction Writing

Write instructions for agents that must follow them every turn. Load the `writing-for-agents` skill first; this skill adds the instruction-specific decisions on top.

## Classify the text

- **Instruction**: always loaded, so every line spends context every turn. Keep only behavior that applies broadly.
- **Merged instruction**: a fragment assembled into the system context by a plugin. It is always loaded.
- **Skill**: loaded on demand through its description. Put branch-specific procedure here.
- **Reference**: consulted on demand. Link it from an instruction or skill.

Keep an instruction to the behavior that applies every turn. If the material applies only to some tasks, write a skill and point to it.

## Workflow

1. Read the target and the nearest instructions. Find the existing source of truth and any contradiction. Keep one owner; report a conflict instead of adding a second rule.
2. Classify each rule: always-on instruction, skill procedure, or reference. Move branch-specific detail down the hierarchy.
3. Pick one leading word for each recurring concept and reuse it. Define it once.
4. Write the positive target behavior first. Use a prohibition only as a hard guardrail, and pair it with the action to take instead.
5. Group related rules under one heading. Keep one meaning in one place.
6. Prune: delete no-ops, duplicated rules, environment restatements, stale details, and examples the agent does not need.
7. Verify: inspect the final file, check symlinks, run `git diff --check`, and run the relevant tests. Report what remains unverified.

## Instruction-specific rules

- Write imperative, active sentences. One instruction per bullet.
- Front-load the trigger: say when the rule applies before the action.
- Make completion criteria checkable: name the observable result.
- Cache only what the agent cannot discover: an unwritten convention, a gotcha, or a reason for a choice. Leave commands, paths, and config to the environment.
- Keep the always-loaded layer short. Move detail behind a pointer or into a skill when only some runs need it.
- Use `AGENTS.md` for repository-wide rules, a skill for a repeatable procedure, and a reference file for lookups.
- Use frontmatter only for skills. Instruction files stay plain Markdown.
- For a formal skill, read the `writing-for-agents` skill's `SKILL-MECHANICS.md` when it is installed.
- Preserve the user's language and existing project conventions unless they conflict with clarity.
- Keep the diff to the target behavior; preserve unrelated content.

## Review checklist

- Every line changes behavior versus the default; otherwise delete it.
- Each meaning has one owner; no rule is repeated in another instruction file.
- The positive target is clear, and every prohibition has a positive replacement.
- The leading words are consistent.
- The trigger and completion criterion are visible.
- The file is as short as the behavior allows.
- Symlinks were edited through their targets and remain links.
- Relevant checks ran; limitations are reported.
