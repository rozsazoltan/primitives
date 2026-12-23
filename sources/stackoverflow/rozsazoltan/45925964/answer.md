# Stack Overflow Question 45925964 — Answers

- Question ID: 45925964
- Question title: How to use Git credential store on WSL (Ubuntu on Windows)?
- Question URL: https://stackoverflow.com/questions/45925964/how-to-use-git-credential-store-on-wsl-ubuntu-on-windows
- Question author: Borek Bernard
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79921667
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/45925964/how-to-use-git-credential-store-on-wsl-ubuntu-on-windows/79921667#79921667
- Question author: Borek Bernard

### Answer Markdown

Although [Carlos Beppler's answer](https://stackoverflow.com/a/47350274/15167500) is reasonable ([reference](https://github.com/git-ecosystem/git-credential-manager/blob/main/docs/wsl.md)) and works, it still fails at runtime because `git.exe` is missing.

Even when I try to get the result directly from the terminal:

```none
> "/mnt/c/Program Files/Git/mingw64/bin/git-credential-manager.exe"

Unhandled Exception: System.Exception: Failed to locate 'git.exe' executable on the path.
   at Microsoft.Git.CredentialManager.EnvironmentExtensions.LocateExecutable(IEnvironment environment, String program)
   at Microsoft.Git.CredentialManager.CommandContext.GetGitPath(IEnvironment environment, IFileSystem fileSystem)
   at Microsoft.Git.CredentialManager.CommandContext..ctor()
   at Microsoft.Git.CredentialManager.Program.Main(String[] args)
```

The error message itself is strange, because Git is installed both on Windows and in the WSL distribution.

```none
❯ git -v
git version 2.53.0.windows.2

❯ wsl git -v
git version 2.52.0
```

**Note**: In my case, access to the Windows PATH is disabled in the WSL distribution through the `[interop] appendWindowsPath=false` setting. That may be what causes the problem, although I have not verified it. I cannot enable it, because similar commands would then become globally available both on Windows and inside the WSL distribution.

To work around this, I made the Windows `git-credential-manager.exe` runnable from WSL by passing the Linux Git executable path through `GIT_EXEC_PATH` and exposing that variable to the Windows process via `WSLENV`. This is the command that made it work:
```˙none
> GIT_EXEC_PATH="$(git --exec-path)" WSLENV="${WSLENV:+$WSLENV:}GIT_EXEC_PATH/wp" "/mnt/c/Program Files/Git/mingw64/bin/git-credential-manager.exe"

Description:

Usage:
  git-credential-manager [command] [options]
[...]
```
I then integrated the same logic into `.gitconfig` using Git's shell-based `credential.helper` mechanism:
```none
[credential]
    helper = "!f() { GIT_EXEC_PATH=\"$(git --exec-path)\" WSLENV=\"${WSLENV:+$WSLENV:}GIT_EXEC_PATH/wp\" exec \"/mnt/c/Program Files/Git/mingw64/bin/git-credential-manager.exe\" \"$@\"; }; f"
```

With this setup, authentication to the remote repository now works correctly from WSL.

References:
* https://git-scm.com/docs/gitcredentials
* https://github.com/git-ecosystem/git-credential-manager/blob/main/docs/configuration.md
* https://github.com/git-ecosystem/git-credential-manager/blob/main/docs/wsl.md
