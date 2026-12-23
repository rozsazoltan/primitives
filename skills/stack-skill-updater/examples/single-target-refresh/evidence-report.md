# Example evidence report

This is a filled example for the paired [before](before.md) and [after](after.md) excerpts. It demonstrates the fields in [report.md](../../assets/report.md) for one target only; it records no real target edit or network check.

**Target:** `vue` (`skills/vue/`) only; other maintained and synchronized packages are out of scope.
**Baseline/date:** Example package baseline `vue` 1.0.0; illustrative date 2026-12-23. Verify the real baseline from `apm.yml` and the target's claimed versions before a refresh.
**Changed:** In `SKILL.md`, replace the vague route and archive link with the existing routing/state and upgrade guides. In `references/routing-state-vueuse.md`, replace the unconditional global-object/refetch advice with one state owner, runtime validation, bounded cache/stale-response rules and a pointer to current primary docs. In `references/sources.md`, remove duplicate non-HTTPS URLs and record primary HTTPS guides. No other target or generated package changes.
**Verified:** Fixture only; the paired excerpts are not runnable package files. For a real pass, run `node skills/stack-skill-updater/scripts/check-package.mjs vue` from the repository root and record its exit status (`0` pass, `1` findings, `2` refusal), evidence path, and the result of any source/content checks separately.
**Limits:** Structure and bibliography syntax checks do not fetch URLs, verify source wording, parse full YAML, run example code, resolve anchor fragments or prove APM installation. No network, dependency install, build, test, runtime or APM integration check was performed for this fixture. Do not install example files as a skill.
**Next step (if requested):** For the real target, collect current official evidence before editing, run the checker and relevant Vue example checks in fresh scratch, then obtain separate approval for repository changes, commits or publication.
