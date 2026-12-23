# Stack Overflow Question 57580420 — Answers

- Question ID: 57580420
- Question title: WSL: Using A WSL symlink folder from Windows
- Question URL: https://stackoverflow.com/questions/57580420/wsl-using-a-wsl-symlink-folder-from-windows
- Question author: Nathan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 80000453
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/57580420/wsl-using-a-wsl-symlink-folder-from-windows/80000453#80000453
- Question author: Nathan

### Answer Markdown

While symlinks work, if goal is to develop projects in WSL and test them on Windows too, or vice versa; [`mutagen-io/mutagen`](https://github.com/mutagen-io/mutagen) or similar sync tool may be better fit.

It lets you exclude unnecessary directories while keeping project synced between two systems, so changes and test results are available immediately during development. You can even sync over network, making same codebase testable on macOS or other machines as well.
