# Third-party notices

## vectorize-io/self-driving-agents

The packages `agents/marketing-seo/`, `agents/marketing-content/`,
`agents/marketing-ecommerce/` and `agents/marketing-social-media/` are generated from
[vectorize-io/self-driving-agents](https://github.com/vectorize-io/self-driving-agents)
by `scripts/build-marketing-skills.mjs`. Every `.apm/agents/*.agent.md` file
reproduces an upstream agent prompt verbatim, with the upstream commit in its
first line. Differences are limited to the directory layout and the frontmatter
each file needs to load as an OpenCode subagent.

Upstream declares the MIT license in its README badge. That repository ships no
`LICENSE` file, so no license text is reproduced here; the attribution and the
MIT terms of the upstream project apply to these derived files. The rest of this
repository stays under AGPL-3.0-or-later as described in `LICENSE`.

Changes made by generation are limited to the directory layout, the frontmatter
of each `SKILL.md` and its reference index.

## erkamyaman/unslop-anything

`skills/unslop-anything/` and `agents/unslop-anything/` are generated from
[erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything) by
`scripts/build-unslop-anything.mjs`. The skill folder is copied verbatim; the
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
