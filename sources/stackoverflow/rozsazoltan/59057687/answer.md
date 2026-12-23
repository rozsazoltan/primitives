# Stack Overflow Question 59057687 — Answers

- Question ID: 59057687
- Question title: How to change default directory in Windows Subsystem for Linux
- Question URL: https://stackoverflow.com/questions/59057687/how-to-change-default-directory-in-windows-subsystem-for-linux
- Question author: d.lanza38
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79446166
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/59057687/how-to-change-default-directory-in-windows-subsystem-for-linux/79446166#79446166
- Question author: d.lanza38

### Answer Markdown

My main problem is that after opening PowerShell, if I type `wsl` without changing directories, WSL starts in the Windows System32 folder, regardless of the Windows Terminal settings.

I wanted to ensure that, since this is a specially protected folder, WSL would switch to the `/root` directory in this case. So, I added the following to my `.bashrc`:

```sh
# Switch to the root directory if WSL is launched from System32
if [[ "$PWD" == "/mnt/c/Windows/System32" ]]; then
  cd ~
fi
```

It's a pretty basic solution, but it actually works.
