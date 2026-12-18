# Principles

These guide every finding, edit and issue draft. When a finding conflicts with a principle, keep the code and report the tradeoff instead of forcing a change.

## The best code is the code never written

- Prefer deletion and simplification over adding an abstraction, helper, option, comment, test or dependency.
- Do not extract a helper only because two or three snippets look similar. Consolidate only when the shared concept is clear, naming is obvious, behavior is identical and the change reduces total code and maintenance cost.
- Do not add speculative flexibility, configuration, wrappers or “for later” branches.
- Never delete validation, security checks, accessibility handling, boundary checks or edge-case tests to make a file shorter.
- The skill itself should add only the minimum files needed to demonstrate or support the workflow.

## Not every comment is unnecessary

Keep a comment when it adds information the code cannot show briefly:

- why a decision was made, tradeoffs, invariants and ordering constraints;
- workarounds, upstream bug references and version constraints;
- domain rules, business reasons and migration notes;
- security, accessibility, license, legal or generated-file information;
- public API documentation and usage examples.

A comment is a removal candidate only when it restates the next line with no added value, or is proven stale and misleading. If you cannot confidently explain why the comment is redundant, keep it. When a comment looks suspicious, record a review issue rather than deleting it.

## Not every rename or shortening is better

- A name is good enough when it is clear and does not mislead. Shorter is not automatically better; abbreviations often cost more than they save.
- Never rename for personal style, token reduction, consistency churn or to make a diff look busy.
- Rename only when the current name conflicts with behavior or causes real ambiguity.
- Renaming is `confirm` tier at best, limited in scope, and never touches public/exported API automatically. Wide call-site churn becomes an issue draft.
- Preserve domain terms, framework conventions and existing terminology even if another name would be shorter.

## Product first, code quality for long-term maintenance

- Shipping the product comes first. Customers do not inspect whether code is perfect or 110%; they experience the product.
- Code quality matters because it keeps the product maintainable over time. Cleanup is a bounded maintenance pass, not a perfection project.
- Never block a feature, hotfix or release for optional polish. If baseline checks fail or a cleanup becomes a refactor, stop and report.
- Prefer a small, reviewable diff with clear evidence over a large rewrite.

## Uncertainty goes to review issues

- If a change needs domain knowledge, API design, behavior decisions, ownership confirmation or wide refactoring, do not apply it.
- Record it as an `issue` finding with evidence, risk, suggested next step and verification needed.
- Every finding needs a decision: `apply` (auto-safe), `confirm` (needs approval), `keep` (intentionally unchanged, with rationale) or `issue` (review/design needed).
- The goal is a tighter codebase without losing intent. When in doubt, leave the code alone and make the review queue useful.
