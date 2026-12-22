# Verification and reporting

Match checks to the claim. Structural checks can support "the skill is navigable"; they cannot support "the example works". Run the narrowest relevant checks, inspect failures before fixing, and re-run affected checks after edits.

## Evidence levels

| Level | Establishes | Does not establish |
| --- | --- | --- |
| File and link inspection | Files exist, frontmatter parses, relative links resolve, code fences balance | External page content, code correctness |
| URL check plus content read | Page is reachable and supports the cited statement on the access date | Claim holds in another version |
| Registry/manifest inspection | Published versions, peer/engine/MSRV ranges | The chosen combination builds or runs |
| Syntax parse or formatter | Code parses in that runtime/parser | Types, behavior, tests or another runtime |
| Typecheck / compile | Types or target code satisfy the compiler | Runtime integration or production behavior |
| Focused test / executable run | Stated behavior passes in the tested environment | Untested dependencies, load, browsers, databases or OSes |
| APM install in disposable project | Package installs and copies the expected files and targets | The skill advice is technically correct |

Never promote a lower level into a higher claim. State the exact version, OS/container/Node/PHP/Rust toolchain, and whether network, database or browser were used.

## 1. Structural checks

- Verify YAML syntax for `apm.yml` and frontmatter in `SKILL.md`. Check `name`, version, description and `references/` files.
- Confirm every router link points to an existing relative file and every reference is reachable from `SKILL.md` or a linked guide.
- Check balanced code fences, final newline, consistent LF line endings, no trailing whitespace and no copy-paste placeholder text.
- Run `git diff --check` for tracked edits. Untracked skill files are not covered by it; inspect them explicitly or run a small file check.
- For renamed/new files, inspect both the old and new pointer paths and the resulting package file list.

Do not claim a validator exists in the repository if it does not. Temporary verification scripts belong in `/tmp/opencode` and should be reported as temporary checks unless the task explicitly asks to add a repository tool.

## 2. Source URL and version checks

- Fetch the exact URL and record final URL, HTTP status or access error, fetch date and the section read.
- A redirect to a different version or page is a finding: do not keep the old claim as verified. Re-check the current documentation path or mark the limitation.
- HTTP 200 is not content verification. Read the relevant section; for dynamic or protected pages, use the approved browser flow and close only tabs you opened.
- Verify package versions from registry metadata or manifests. Compare peer, engine, MSRV and feature requirements; record the intersection.
- When a tool or registry is offline or blocked, report that; do not replace a failed check with memory.

## 3. Example and code checks

Use a scratch project outside the repository, for example `/tmp/opencode/<task>-<random>/`, and keep logs there. Do not install dependencies into the target repository or globally.

- Extract every claimed runnable block from the reference into its declared file layout. Remove only clearly marked labels, not code.
- Check syntax first, then typecheck/compile/lint, then focused tests and smoke execution when the project provides them.
- For Rust: `cargo fmt --check`, `cargo test`, `cargo clippy --all-targets --all-features -- -D warnings` and a CLI smoke run when the example supports them. Check std-only examples without unavailable Tokio dependencies separately from Tokio examples.
- For Vue/JavaScript/TypeScript: inspect `package.json` engines and peer ranges, install exact pinned versions in scratch, run the declared `type-check`/`typecheck`, tests, lint, format check including/excluding generated output as documented, and build/smoke run.
- For Laravel/PHP: `php -l`, a Pest/PHPUnit run in an isolated app when dependencies are available, route/config smoke checks, and SQL fixture checks for stated aggregate or concurrency invariants. A SQLite fixture does not reproduce production PostgreSQL locking or plans.
- For architecture guidance: verify decision consistency, failure-window reasoning, invariants and scenario tests in the affected examples; do not substitute prose confidence for a runnable check when a runnable example is claimed.

Dependency installs require explicit approval before adding packages, tools, browsers or crates, per repository/session rules. Use an isolated scratch directory, a local cache/home where appropriate, and pinned versions. If approval is absent, stop at checks that use already installed tools and record the gap.

## 4. Package integration check

When `apm.yml`, router names, frontmatter or package layout changed, and the `apm` CLI is available, test installation in a fresh temporary project:

- Create a disposable project and a manifest listing only the target package by its local path.
- Run `apm install --target opencode,claude,codex,copilot` (or the package's declared targets) with an isolated home/cache if the tool supports it.
- Record the command, exit status and resulting tree. Confirm installed files match the package byte-for-byte and no unrelated repository files moved.
- If APM is unavailable or installation fails, report it rather than hiding the gap. Do not install or upgrade APM globally without approval.

## 5. After edits

- Re-read modified files and inspect status/diff, including untracked paths. Check that only the selected target and agreed package metadata changed.
- Re-run structural checks and any code test whose input changed. A previous green result is stale after edits.
- If a check fails, preserve the log and fix the cause; do not weaken an assertion or claim to get green.

## Report format

End a refresh pass with these concise fields:

- **Target:** exact skill and path.
- **Baseline/date:** package and runtime versions checked, and access date.
- **Changed:** files and the substantive change; distinguish primary-source updates from local judgment.
- **Verified:** commands, exit statuses and observed results; log paths for scratch work.
- **Limits:** skipped checks, unverified runtimes/services, source access failures and remaining risks.
- **Next step:** only if the user asks for another target, publish step or follow-up; never commit, push or rewrite Git state implicitly.
