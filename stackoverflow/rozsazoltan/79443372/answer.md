# Stack Overflow Question 79443372 — Answers

- Question ID: 79443372
- Question title: Opening a file located on WSL with VSCode from the command line
- Question URL: https://stackoverflow.com/questions/79443372/opening-a-file-located-on-wsl-with-vscode-from-the-command-line
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79443373
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79443372/opening-a-file-located-on-wsl-with-vscode-from-the-command-line/79443373#79443373
- Question author: rozsazoltan

### Answer Markdown

If I don't use the Windows environment variables on the WSL system and instead create my own code command, I have the ability to modify the attributes before invoking the actual Windows-based code command via PowerShell.

In my custom code command placed in `/usr/local/bin/`, I first manipulate the arguments, and secondly, pass them to the Windows-based code command via PowerShell.

```sh
# /usr/local/bin/code

distroName=$WSL_DISTRO_NAME
args=()
remoteAdded=false

# Modify arguments to add correctly --remote flag when detect Linux-based path
for arg in "$@"; do
  if [[ $arg =~ ^/ ]]; then
    # Add --remote and the Linux path
    args+=("--remote \"wsl+$distroName\"" "$arg")
    remoteAdded=true
  else
    args+=("$arg")
  fi
done

# Remove -r if --remote was added
if $remoteAdded; then
  args=("$(echo ${args[@]} | sed 's|^-r ||; s| -r$||; s| -r ||g')")
fi

# Invoke VSCode through PowerShell from Windows
/mnt/c/Windows/System32/WindowsPowerShell/v1.0/powershell.exe "& {code ${args[@]}}"
```

Thus, when you invoke the
```none
code -r -g /path/to/file.vue
```
command from a helper tool on Linux, the code file is transformed and forwarded to Windows, where it is opened with `code.exe`:
```none
code --remote "wsl+DISTRO_NAME" -g /path/to/file.vue
```

After this, only a warning message will appear from PowerShell/VSCode for us:

> CMD.EXE was started with the above path as the current directory.<br>
> UNC paths are not supported.  Defaulting to Windows directory.

To hide it, we can simply disable the output of PowerShell's response (only in the case of `$remoteAdded`, because otherwise, with the `code` command, you can query things like `--list-extensions`, which is something that should work).

```sh
# Invoke VSCode through PowerShell from Windows
if $remoteAdded; then
  echo -e " > $(tput setaf 222)$(tput setab 0)Opening file:$(tput sgr0) $fileToOpen"
  # Don't need result message (disable warning: UNC paths are not supported)
  /mnt/c/Windows/System32/WindowsPowerShell/v1.0/powershell.exe "& {code ${args[@]} > \$null 2>&1}"
else
  /mnt/c/Windows/System32/WindowsPowerShell/v1.0/powershell.exe "& {code ${args[@]}}"
fi
```
