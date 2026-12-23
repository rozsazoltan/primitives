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
| `sources/` | Archived Stack Overflow and GitHub Discussion snapshots cited by skills |

An empty directory keeps a `.gitkeep` so the layout stays visible.

## Agents

| Package | Covers |
| --- | --- |
| `agents/marketing-content` | Content marketing agents for authorship, editorial production and growth experiments |
| `agents/marketing-ecommerce` | Ecommerce marketing agents for cross-border storefronts and live-stream selling |
| `agents/marketing-seo` | Search marketing agents for technical SEO, AI citations, app stores, Baidu and video search |
| `agents/marketing-social-media` | Social media agents for short video, carousels, LinkedIn, Reddit, podcasts and platform strategy |
| `agents/unslop-anything` | Design audit agent for AI-looking UI and user friction in mobile and web apps |
| `agents/cavecrew` | Caveman cavecrew subagents for read-only code location, surgical edits and diff review |

Each package deploys OpenCode subagents through APM's `.apm/agents/` layout:

```bash
apm install rozsazoltan/primitives/agents/marketing-seo --target opencode
```

The agents land in `.opencode/agents/<name>.md` and appear as subagents in the session. The four marketing packages are generated from
[vectorize-io/self-driving-agents](https://github.com/vectorize-io/self-driving-agents);
`agents/unslop-anything` from
[erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything);
`agents/cavecrew` from
[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman). See [NOTICE.md](NOTICE.md).

## Skills

The ten maintained skills include optional `assets/` templates, runnable `examples/` where useful, focused `scripts/` for repeatable offline verification, and three `evals/evals.json` scenarios. Start with `SKILL.md` and open only the material relevant to the task; reference guides link to the canonical example files instead of duplicating code. Scripts never install dependencies, write into an installed skill, or change database state; some checks need project-provided toolchains or caches and say so. For a regression check, give separate sessions the same `prompt` with the previous and current skill. Keep `expected_output` and `expectations` hidden until grading. Record evidence for each criterion; a good answer does not prove that the example runs or that the host selects the skill automatically.

| Package | Covers |
| --- | --- |
| `skills/architecture-designer` | Architecture design and review: [PHP/Rust APIs for offline JS/Vue clients](skills/architecture-designer/references/offline-api.md), Laravel PHP to Rust migration, data ownership, failure analysis, ADRs, verification and checked offline-sync fixtures |
| `skills/caveman-skills` | Caveman communication skills: terse and Classical Chinese modes, commit and review helpers, compression, help, stats and cavecrew delegation (9 skills) |
| `skills/hindsight-knowledge-bank-read` | Read-only Hindsight knowledge banks: list banks and documents, search passages |
| `skills/hindsight-knowledge-bank-write` | Create banks and documents, replace or tag documents, delete one document after explicit confirmation; bank deletion is not supported |
| `skills/hindsight-article-memory` | Save articles, links, screenshots or pasted text to the shared `dev-knowledge` bank with a summary and preserved original content |
| `skills/hindsight-article-recall` | Read-only search of saved `dev-knowledge` articles for references related to the current task |
| `skills/instruction-writing` | Write always-loaded agent instructions with writing-for-agents: context budget, positive phrasing, pruning and verification |
| `skills/javascript-typescript` | Modern JavaScript and TypeScript: language and runtime, types and tsconfig, ESM packages, ESLint and Prettier, Vitest and Node tests, runnable package/CLI and sync examples, offline verification and primary practitioner guidance (optional archive notes) |
| `skills/laravel` | Laravel 13 and PHP: SQL-first data access, query plans, batched projections, validation, transactional outbox, queues, Pest, deployment, runnable overlay with import/outbox examples, isolated verification and primary practitioner guidance (optional archive notes) |
| [skills/tailwindcss](skills/tailwindcss/SKILL.md) | Build and debug Tailwind CSS v4 features, design utilities, plugins and custom namespaces, configure apps and monorepos, migrate from v3, inspect projects with a bundled read-only project mapper and search the [Stack Overflow case index](skills/tailwindcss/references/cases.md) |
| `skills/mariadb` | MariaDB agent skills: SQL statements, functions, client tools, connectors, query optimization, migrations, schema management, vector search and Laravel (86 skills) |
| `skills/mengto-3d` | MengTo 3D: Three.js scenes, materials, lighting, cameras and procedural environments (51 skills) |
| `skills/mengto-codex` | MengTo Codex: Codex workflows, prompts and agent task patterns (20 skills) |
| `skills/mengto-game-combat` | MengTo game combat: combat feel, timing, feedback and encounter design (7 skills) |
| `skills/mengto-game-development` | MengTo game development: systems, levels, mechanics and production workflows (46 skills) |
| `skills/mengto-illustration` | MengTo illustration: composition, style and image-making workflows (15 skills) |
| `skills/mengto-mac-development` | MengTo Mac development: native Mac app workflows (3 skills) |
| `skills/mengto-media` | MengTo media: production, audio and asset workflows (7 skills) |
| `skills/mengto-procedural-film` | MengTo procedural film: animation and generated sequences (9 skills) |
| `skills/mengto-ui` | MengTo UI: interface layout, components and interaction design (9 skills) |
| `skills/mengto-video-editing` | MengTo video editing: pacing, transitions and post-production (12 skills) |
| `skills/mengto-web-design` | MengTo web design: layout, styling, responsive behavior and landing pages (117 skills) |
| `skills/mengto-workflow` | MengTo workflow: reusable agent and project workflows (5 skills) |
| `skills/pestphp` | Pest for PHP and Laravel: expectations, datasets, hooks, Laravel feature tests, isolation, parallel and coverage guidance, standalone runnable example and offline verification |
| `skills/project-recon` | Read-only monorepo reconnaissance: bounded manifest scan, workspace packages, framework and test-runner detection, skill recommendations, JSON/Markdown reports and tests |
| `skills/rust` | Rust and Cargo: ownership, errors, Tokio, profiling and benchmark design, compiled development patterns, named practitioners, Clippy, RustSec, beta Laravel Rust, runnable Cargo/CSV examples and offline verification |
| `skills/rust-testing` | Rust testing: unit, integration and doc tests, deterministic seams, Tokio async tests, property tests with proptest, fuzz/mutation/coverage bounds and a runnable Cargo example |
| `skills/stack-skill-updater` | Refresh one stack skill at a time: source and compatibility review, lean routing, on-demand references, single-target before/after fixture and read-only package checker |
| `skills/unslop-anything` | Find and fix AI-looking UI in mobile and web apps, with a static detector and style references |
| `skills/vitest` | Vitest for JavaScript, TypeScript and Vue: projects, assertions, mocks and timers, async/abort/cleanup, component/browser testing, snapshots, coverage, CI, runnable example and offline verification |
| `skills/vue` | Vue 3: reactivity and composables, components, routing and state with Pinia and VueUse, Vitest and Test Utils, runnable task-board and offline-capture examples, offline doc checks and primary practitioner guidance (optional archive notes) |

Install a skill with APM:

```bash
apm install rozsazoltan/primitives/skills/architecture-designer --target opencode
apm install rozsazoltan/primitives/skills/hindsight-article-memory --target opencode
apm install rozsazoltan/primitives/skills/hindsight-article-recall --target opencode
apm install rozsazoltan/primitives/skills/hindsight-knowledge-bank-read --target opencode
apm install rozsazoltan/primitives/skills/hindsight-knowledge-bank-write --target opencode
apm install rozsazoltan/primitives/skills/instruction-writing --target opencode
apm install rozsazoltan/primitives/skills/javascript-typescript --target opencode
apm install rozsazoltan/primitives/skills/laravel --target opencode
apm install rozsazoltan/primitives/skills/tailwindcss --target opencode
apm install rozsazoltan/primitives/skills/mariadb --target opencode
apm install rozsazoltan/primitives/skills/mengto-web-design --target opencode
apm install rozsazoltan/primitives/skills/pestphp --target opencode
apm install rozsazoltan/primitives/skills/project-recon --target opencode
apm install rozsazoltan/primitives/skills/rust --target opencode
apm install rozsazoltan/primitives/skills/rust-testing --target opencode
apm install rozsazoltan/primitives/skills/stack-skill-updater --target opencode
apm install rozsazoltan/primitives/skills/unslop-anything --target opencode
apm install rozsazoltan/primitives/skills/vitest --target opencode
apm install rozsazoltan/primitives/skills/vue --target opencode
```

## Commands

| Package | Covers |
| --- | --- |
| `commands/caveman` | Slash commands for Caveman modes, commits, review, help, stats and markdown compression |

Install the commands together with the skills. `/caveman-compress` requires
the `caveman-compress` skill from `skills/caveman-skills`.

```bash
apm install rozsazoltan/primitives/commands/caveman rozsazoltan/primitives/skills/caveman-skills --target opencode
```

## Syncing upstream

`.github/workflows/sync.yml` is the single entry point. It runs daily and on
demand, and calls one reusable workflow per source, one after another:

| Workflow | Regenerates | Script |
| --- | --- | --- |
| `sync-marketing-skills.yml` | `agents/marketing-*` | `scripts/sync-marketing-skills.mjs` |
| `sync-unslop-anything.yml` | `skills/unslop-anything`, `agents/unslop-anything` | `scripts/sync-unslop-anything.mjs` |
| `sync-mengto-skills.yml` | `skills/mengto-*` | `scripts/sync-mengto-skills.mjs` |
| `sync-mariadb-skills.yml` | `skills/mariadb` | `scripts/sync-mariadb-skills.mjs` |
| `sync-caveman-skills.yml` | `skills/caveman-skills`, `commands/caveman`, `agents/cavecrew` | `scripts/sync-caveman-skills.mjs` |

Each script accepts `--check` to report drift without writing. To add a source,
add a script, a reusable workflow with `on: workflow_call`, and a job in
`sync.yml`.

The MengTo packages copy `SKILL.md`, `REFERENCES.md`, and `references/**` only.
Upstream `scripts/` directories, demos, and large assets are omitted. The
MariaDB package copies upstream skill folders verbatim under `reference/` and
generates a router `SKILL.md`.

The Caveman packages mirror the skill, command and cavecrew agent selection of
upstream's OpenCode installer. The upstream runtime plugin and always-on
`AGENTS.md` rule are not shipped by APM; use the upstream installer when plugin
mode tracking is needed.

## Installation

Install a package directly with APM:

```bash
apm install rozsazoltan/primitives/<primitive>/<package> --target opencode
```

Replace the placeholders with the directory path. A package that needs other packages declares them in its own `apm.yml`, so installing it installs everything it depends on.

## License

Licensed under the GNU Affero General Public License, version 3 or later. See [LICENSE](LICENSE).
