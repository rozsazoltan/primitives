---
name: worktrunk
description: Manage git worktrees with Worktrunk (git-wt or wt) and lazywt, including creating and switching worktrees, promoting the active branch into the repository root, merging, removing and cleaning worktrees, and launching agents in parallel worktrees. Use for worktree setup on Windows or WSL, .worktrees path configuration, OpenCode plugin setup, or worktree cleanup before Git Town branch cleanup.
---
# Worktrunk
Worktrunk keeps parallel branches in separate worktrees and replaces manual `git worktree add/remove` with branch-addressed commands. `lazywt` is a wrapper that opens the Worktrunk picker.
## Requirements
- `git-wt` on `PATH`. Linux and macOS also accept `wt`; Windows Terminal already owns `wt`, so use `git-wt` on Windows.
- This skill was verified against Worktrunk 0.83.0.
- Worktrees are addressed by branch name or by worktree path.
- Shell integration is optional and only changes the caller's directory. In an agent shell it is usually inactive: `switch` prints the path and stays put. Read the path from `--format=json` or pass `-C <path>` to later commands.
- User config lives at `~/.config/worktrunk/config.toml`. Project config lives at `.config/wt.toml` inside a worktree.
## Install
Install the Windows-named binary so the command works on both platforms:
```bash
bin install --name '*/git-wt*' https://github.com/max-sixty/worktrunk
git-wt --version
```
Update it with `bin update git-wt`.
Optional shell integration and completion, per OS and per WSL installation:
```bash
git-wt config shell install --cmd git-wt --dry-run
git-wt config shell install --cmd git-wt
```
Optional OpenCode plugin (activity tracking only, not an MCP server):
```bash
git-wt config plugins opencode install
```
Optional `lazywt` picker wrapper:
```bash
bin install https://github.com/rozsazoltan/lazywt
```
Load `lazywt.ps1` from PowerShell or `lazywt.sh` from Bash/Zsh, or call `git-wt switch` directly.
## Configure the worktree path
Use one predictable directory per branch, inside `.worktrees/`:
```toml
# ~/.config/worktrunk/config.toml
#:schema https://worktrunk.dev/schema/user-config.json
worktree-path = ".worktrees/{{ branch | sanitize }}"
```
- Add `.worktrees/` to `.gitignore`. Promotion refuses to run while the root worktree has an untracked `.worktrees/` directory.
- On WSL, symlink the Windows config instead of maintaining two files:
```sh
mkdir -p ~/.config/worktrunk
ln -s /mnt/c/Users/dev/.config/worktrunk/config.toml ~/.config/worktrunk/config.toml
```
- Create a committed project config with `git-wt config create --project`; hooks and aliases then travel with the repository.
## Core commands
```bash
git-wt switch                      # interactive picker
git-wt switch <branch>             # switch to the branch's worktree, creating it if needed
git-wt switch --create <branch>    # new branch and worktree
git-wt switch pr:123               # check out a pull request's branch
git-wt list                        # worktrees with status, upstream and commit
git-wt list --branches             # include branches without worktrees
git-wt list --full                 # add CI status and summaries
```
`git-wt switch --format=json` prints `{action, branch, path}` on stdout. Diagnostics go to stderr; parse stdout only.
## Foreground-first workflow
Keep the branch being edited in the repository root and every other branch under `.worktrees/`:
```bash
git-wt step promote <branch>       # swap that branch into the root worktree
git-wt step promote main           # restore the canonical layout
```
- Promotion requires a clean worktree. It swaps branches and gitignored files between worktrees.
- After promotion, `.worktrees/<branch>` holds the previous branch and `git-wt list` marks the mismatch with `⚐`. Run `git-wt step promote main` before removing either worktree.
- `step promote` is experimental. Verify the branch in the root worktree with `git branch --show-current` before editing.
## Merge and remove
```bash
git-wt merge                       # commit, squash, rebase, merge to local target, remove source
git-wt merge --no-squash           # keep commits
git-wt merge --no-remove           # keep the source worktree
git-wt merge --branch feat/x       # merge another worktree's branch
```
- `merge` merges into the local target and never fetches. Fetch first when the target may be behind.
- Project hooks run during merge; a failing test hook stops it.

```bash
git-wt remove                      # current worktree
git-wt remove feat/x feat/y        # specific worktrees or branches
git-wt remove --no-delete-branch   # keep the branch
```
Removal rules:
- An integrated or empty branch is deleted with its worktree.
- A branch without a worktree is pruned in place.
- An unmerged branch is kept and the command prints the `-D` hint.
- `-D, --force-delete` deletes an unmerged branch. This loses commits; confirm that the work is integrated or backed up first.
- `-f, --force` removes a dirty worktree. Worktrunk saves the changes under `refs/wt-backup/<branch>` and prints a recovery command, but ignored files and submodule changes are not saved.
## Clean up worktrees
```bash
git fetch --prune
git-wt list
git-wt list --branches
```
Rows whose status is `_` (same commit) or `⊂` (content integrated elsewhere) are safe to delete. Preview the candidates:
```bash
git-wt list --format=json \
  | jq -r '.items[] | select(.display.state == "integrated" or .display.state == "empty") | .branch'
```
Then remove them in one command:
```bash
git-wt remove <branch>...
```
If removal reports `Branch unmerged`, stop. Inspect the branch before adding `-D`; the remote branch may be gone while the local commits are not merged. For stale administrative entries left by manually deleted directories:
```bash
git worktree prune --dry-run --verbose
git worktree prune
```
## Parallel agents
```bash
git-wt switch --create <branch> -x opencode -- run '<task>'
git-wt switch --create <branch> -x claude -- '<prompt>'
```
`-x` starts the program in the selected worktree. The program runs there even when the invoking shell does not follow. See the Git Town skill when branch stacks or stale remote cleanup are also involved.
## Git Town coexistence
Git Town checks out branches and cannot operate on a branch that is active in another worktree.
- `git town sync --gone` silently skips branches checked out in linked worktrees.
- `git town delete` fails with `branch ... is active in another worktree`.
Remove or promote worktrees first, then run Git Town branch cleanup.
## Boundaries
- Do not run `merge` against a stale target without fetching; it does not fetch.
- Do not use `-D` or `-f` without showing `git-wt list` first and confirming the affected branch.
- Do not remove the root worktree while an agent session is editing it.
- Treat `step promote` as experimental and verify the resulting branch layout.
- Do not infer that a branch is merged from the remote being gone. Fetch and inspect the integration state.
Completion criterion: the reported worktree layout matches `git-wt list`, the intended branch is in the root worktree when foreground-first is requested, and every removed branch was either integrated or explicitly force-deleted.
