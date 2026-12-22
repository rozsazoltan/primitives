# Third-party notices

## vectorize-io/self-driving-agents

The packages `agents/marketing-seo/`, `agents/marketing-content/`,
`agents/marketing-ecommerce/` and `agents/marketing-social-media/` are generated from
[vectorize-io/self-driving-agents](https://github.com/vectorize-io/self-driving-agents)
by `scripts/sync-marketing-skills.mjs`. Every `.apm/agents/*.agent.md` file
reproduces an upstream agent prompt with the upstream commit in its first line.
Differences are limited to the directory layout, the frontmatter each file needs
to load as an OpenCode subagent, and removing corrupted heading prefixes and
control characters from upstream text.

Upstream declares the MIT license in its README badge. That repository ships no
`LICENSE` file, so no license text is reproduced here; the attribution and the
MIT terms of the upstream project apply to these derived files. The rest of this
repository stays under AGPL-3.0-or-later as described in `LICENSE`.

## erkamyaman/unslop-anything

`skills/unslop-anything/` and `agents/unslop-anything/` are generated from
[erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything) by
`scripts/sync-unslop-anything.mjs`. The skill folder is copied verbatim, except
literal zero-width joiners in JavaScript sources are escaped as `\u200d`; the
agent package adds `apm.yml` and one `.apm/agents/unslop-anything.agent.md` whose
frontmatter and opening lines are derived from the upstream
`skills/unslop-anything/agents/openai.yaml`, with the upstream commit in a
comment on its second line.

Upstream is MIT licensed, Copyright (c) 2026 Erkam Yaman. The upstream `LICENSE`
text applies to these derived files; attribution is kept in every generated
file. The rest of this repository stays under AGPL-3.0-or-later as described in
`LICENSE`.

## MengTo/Skills

The packages `skills/mengto-3d/`, `skills/mengto-codex/`,
`skills/mengto-game-combat/`, `skills/mengto-game-development/`,
`skills/mengto-illustration/`, `skills/mengto-mac-development/`,
`skills/mengto-media/`, `skills/mengto-procedural-film/`, `skills/mengto-ui/`,
`skills/mengto-video-editing/`, `skills/mengto-web-design/` and
`skills/mengto-workflow/` are generated from
[MengTo/Skills](https://github.com/MengTo/Skills) by
`scripts/sync-mengto-skills.mjs`. Each package has a generated `SKILL.md` router
with the upstream commit in the file, plus copies of upstream `SKILL.md`,
`REFERENCES.md`, and `references/**`. Upstream `scripts/` directories, demos,
and large assets are omitted; files kept under `references/` are reproduced
verbatim.

Upstream is MIT licensed, Copyright (c) 2026 Meng To. The upstream `LICENSE`
text applies to these derived files; attribution is kept in every generated
file. The rest of this repository stays under AGPL-3.0-or-later as described in
`LICENSE`.

## mariadb-corporation/ai-plugins

`skills/mariadb/` is generated from
[mariadb-corporation/ai-plugins](https://github.com/mariadb-corporation/ai-plugins)
by `scripts/sync-mariadb-skills.mjs`. Upstream skill folders under
`opencode/dev-plugin/skills/` are copied verbatim into
`skills/mariadb/reference/<skill>/`; the package `SKILL.md` is a generated
router with the upstream commit. Only `skills/mariadb/` is written.

The upstream plugin is GPL-2.0; its bundled skills are vendored from
`mariadb-corporation/mariadb-docs/agent-skills`, MariaDB Foundation skills and
repository-local `additional-skills/` (GPL-2.0), and retain their original
licenses. The topical layer is MIT licensed, Copyright (c) 2026 Robert Silén.
Attribution and the upstream commit stay in the generated router; use of these
files is subject to the upstream terms. The rest of this repository stays under
AGPL-3.0-or-later as described in `LICENSE`.

## JuliusBrussee/caveman

`skills/caveman-skills/`, `commands/caveman/` and `agents/cavecrew/` are
generated from
[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) by
`scripts/sync-caveman-skills.mjs`. The skill folders selected by upstream's
OpenCode installer are copied verbatim under `.apm/skills/`; the OpenCode
command prompts are copied under `.apm/prompts/`; the cavecrew agents are
adapted to APM OpenCode subagents by keeping the upstream description, dropping
the other upstream frontmatter fields (`name`, provider-less `model`,
Claude-style `tools`) and adding `mode: subagent`, with the upstream commit in
a source comment. The upstream runtime plugin and always-on `AGENTS.md` rule
are not shipped by these packages.

Upstream is Apache-2.0 licensed, Copyright 2026 Julius Brussee. Each package
includes the upstream `LICENSE` from the same commit as its files. The upstream
license terms apply to these derived files; attribution is kept in this notice
and the upstream commit in generated agent files and sync runs. The rest of
this repository stays under AGPL-3.0-or-later as described in `LICENSE`.
