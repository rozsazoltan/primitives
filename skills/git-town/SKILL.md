---
name: git-town
description: Manage branch stacks and stale branch cleanup with Git Town (git town). Use when initializing Git Town, syncing or shipping branches, deleting merged or obsolete branches, cleaning local branches whose remote is gone, handling stack parent relationships, or scripting non-interactive Git Town commands. Covers Windows and WSL setup, dry runs, undo, and coexistence with Worktrunk worktrees.
---
# Git Town
Git Town adds stack-aware branch commands on top of Git: it records each feature branch's parent, syncs the stack, and deletes obsolete branches. It manages branches, not worktrees.
## Requirements
- `git town --version` succeeds. This skill was verified against Git Town 24.2.0.
- Run commands inside the repository. Git Town stores its configuration in the repository's Git config.
- Non-interactive use requires a configured main branch and a recorded parent for every feature branch it touches. When either is missing, Git Town exits with a configuration error instead of guessing.
- For agents, pass `--non-interactive` so a prompt never blocks the session.
## Install
Use the binary manager on Intel Windows and WSL:
```bash
bin install https://github.com/git-town/git-town -n "git-town_*_intel_64.*"
git town --version
```
Update it with `bin update git-town`.
## Initialize a repository
```bash
git town init
git config git-town.main-branch main
git config --global fetch.prune true
git town config
```
- `git town init` performs the interactive setup and writes the repository configuration.
- `git town config` prints the effective settings, including main branch, perennial branches, sync strategies and forge tokens. Use it to verify setup.
- `fetch.prune true` removes remote-tracking refs that no longer exist on every fetch. This is what produces the `[gone]` markers used below.
- Set `git-town.sync-tags false` when a sync should not push tags. `--no-push` stops branch pushes but still pushes tags unless this is set.
## Parents and stacks
Feature branches created by Git Town record their parent automatically. Imported branches do not.
```bash
git town branch                       # show the local hierarchy
git town set-parent main              # on the current branch
git town set-parent <parent> --non-interactive
```
The parent is stored as `git-town-branch.<branch>.parent`. To prepare many imported branches without checking each one out:
```bash
git config git-town-branch.feat/example.parent main
```
A missing parent produces:
```text
Error: cannot determine parent branch for "<branch>"
```
Set the parent before running a non-interactive sync.
## Everyday commands
```bash
git town hack <branch>          # new feature branch off the main branch
git town append <branch>        # new child of the current branch
git town sync                   # sync the current branch and its ancestors
git town sync --stack           # sync every branch in the current stack
git town sync --all             # sync every local branch
git town propose                # create or update the proposal
git town ship                   # merge the branch into its parent and delete it
git town undo                   # undo the most recent Git Town command
git town status                 # inspect a suspended command
git town continue               # resume after resolving conflicts
git town skip                   # resume by skipping the current branch
```
- `sync` pulls, merges the parent, and pushes by default. Use `--dry-run --no-push` to preview.
- `sync --all` and `--stack` switch branches and can rewrite many of them. Preview them before running in a repository with worktrees.
- `offline yes|no` avoids network operations. It writes the global Git config, so restore it with `offline no` afterwards.
## Clean branches whose remote is gone
A merged pull request usually deletes its remote branch while the local branch and its worktree remain.
```bash
git fetch --prune
git branch -vv
```
`[origin/<branch>: gone]` marks a local branch whose upstream no longer exists. Preview the cleanup:
```bash
git -c git-town.sync-tags=false town sync --gone --no-push --dry-run
```
Inspect every branch in the output, then run:
```bash
git -c git-town.sync-tags=false town sync --gone --no-push
```
What `--gone` does:
- Processes only branches whose remote is gone.
- Checks each one out, then runs `git branch -D`, so unmerged local commits are deleted.
- Restores the previous branch when it finishes.
- Pushes tags unless `git-town.sync-tags` is false. `--no-push` alone does not stop the tag push.
`git town undo` restores the local branch after an accidental deletion, but not the remote branch, which was already gone.
Preserve work that may not be merged before running the cleanup:
```bash
git branch backup/<branch> <branch>
```
The backup has no upstream, so a later `--gone` run ignores it. Alternatively push or merge the work first.
## Delete one branch
```bash
git town delete <branch> --dry-run
git town delete <branch>
```
`delete` removes the local branch and its tracking branch. With a live upstream it runs `git push origin :<branch>` and then `git branch -D`; it is destructive on the remote too. It refuses a branch that is active in another worktree:
```text
Error: branch <branch> is active in another worktree
```
## Worktrees and Worktrunk
Git Town cannot check out a branch that another worktree holds.
- `git town delete` errors on such a branch.
- `git town sync --gone` silently skips it, so the cleanup looks successful while the branch remains.
Clean worktrees first with the Worktrunk skill or native Git:
```bash
git-wt list
git-wt remove <branch>...
# or: git worktree remove <path>
git worktree prune
```
Then rerun the Git Town cleanup. Never force-delete a branch that Worktrunk just reported as unmerged without inspecting it.
## Automation
Neither Git Town nor Worktrunk runs a background service. Automation is a scheduled host command.
A safe periodic sequence:
```bash
git fetch --prune
git -c git-town.sync-tags=false town sync --gone --no-push --dry-run
```
Run the real cleanup only after reviewing the preview, because `--gone` deletes unmerged commits. Prefer a manual or approved step over an unattended force delete. Schedule it with Task Scheduler on Windows or cron/systemd on Linux and WSL.
## Boundaries
- Do not run `sync --all` or `--gone` without a preview when unmerged work may exist.
- Do not treat `sync` as branch deletion only; it merges or rebases according to configuration.
- Do not run non-interactive commands before main branch and parents are configured.
- Do not delete a branch that is active in a worktree; remove the worktree first.
- Do not assume `--no-push` means no network writes; it still pushes tags unless `sync-tags` is false.
- Do not use `git town offline yes` as a permanent setting; it is global.
Completion criterion: the branch hierarchy matches `git town branch`, every deleted branch was either integrated or explicitly backed up, and `git town status` reports no suspended command.
