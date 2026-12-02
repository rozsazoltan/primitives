# Primitives

Curated agent primitives maintained by [rozsazoltan](https://github.com/rozsazoltan).

Each primitive is its own directory and follows the layout used by agent hosts such as [OpenCode](https://opencode.ai/) and [APM](https://github.com/microsoft/apm).

## Layout

| Directory | Holds |
| --- | --- |
| `agents/` | Subagent packages (`.apm/agents/*.agent.md`) |
| `skills/` | Skill packages (`SKILL.md`) |
| `commands/` | Command packages |
| `instructions/` | Instruction packages |

An empty directory keeps a `.gitkeep` so the layout stays visible.

## Agents

| Package | Covers |
| --- | --- |
| `agents/marketing-content` | Content marketing agents for authorship, editorial production and growth experiments |
| `agents/marketing-ecommerce` | Ecommerce marketing agents for cross-border storefronts and live-stream selling |
| `agents/marketing-seo` | Search marketing agents for technical SEO, AI citations, app stores, Baidu and video search |
| `agents/marketing-social-media` | Social media agents for short video, carousels, LinkedIn, Reddit, podcasts and platform strategy |
| `agents/unslop-anything` | Design audit agent for AI-looking UI and user friction in mobile and web apps |

Each package deploys OpenCode subagents through APM's `.apm/agents/` layout:

```bash
apm install rozsazoltan/primitives/agents/marketing-seo --target opencode
```

The agents land in `.opencode/agents/<name>.md` and appear as subagents in the session. The four marketing packages are generated from
[vectorize-io/self-driving-agents](https://github.com/vectorize-io/self-driving-agents);
`agents/unslop-anything` from
[erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything). See [NOTICE.md](NOTICE.md).

## Skills

| Package | Covers |
| --- | --- |
| `skills/git-town` | Stack-aware branch sync and shipping, stale branch cleanup, dry runs and undo |
| `skills/hindsight-knowledge-bank-read` | Read-only Hindsight knowledge banks: list banks and documents, search passages |
| `skills/hindsight-knowledge-bank-write` | Create banks and documents, replace or tag documents, delete one document after explicit confirmation; bank deletion is not supported |
| `skills/unslop-anything` | Find and fix AI-looking UI in mobile and web apps, with a static detector and style references |
| `skills/worktrunk` | Worktree creation, promotion, merging and cleanup with Worktrunk and lazywt on Windows and WSL |

Install a skill with APM:

```bash
apm install rozsazoltan/primitives/skills/git-town --target opencode
apm install rozsazoltan/primitives/skills/hindsight-knowledge-bank-read --target opencode
apm install rozsazoltan/primitives/skills/hindsight-knowledge-bank-write --target opencode
apm install rozsazoltan/primitives/skills/unslop-anything --target opencode
apm install rozsazoltan/primitives/skills/worktrunk --target opencode
```

## Syncing upstream

`.github/workflows/sync.yml` is the single entry point. It runs daily and on
demand, and calls one reusable workflow per source, one after another:

| Workflow | Regenerates | Script |
| --- | --- | --- |
| `sync-marketing-skills.yml` | `agents/marketing-*` | `scripts/build-marketing-skills.mjs` |
| `sync-unslop-anything.yml` | `skills/unslop-anything`, `agents/unslop-anything` | `scripts/build-unslop-anything.mjs` |

Each script accepts `--check` to report drift without writing. To add a source,
add a script, a reusable workflow with `on: workflow_call`, and a job in
`sync.yml`.

## Installation

Install a package directly with APM:

```bash
apm install rozsazoltan/primitives/<primitive>/<package> --target opencode
```

Replace the placeholders with the directory path. A package that needs other packages declares them in its own `apm.yml`, so installing it installs everything it depends on.

## License

Licensed under the GNU Affero General Public License, version 3 or later. See [LICENSE](LICENSE).
