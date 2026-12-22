# Stack Overflow Question 79358284 — Answers

- Question ID: 79358284
- Question title: Listing Remote extensions in VSCode
- Question URL: https://stackoverflow.com/questions/79358284/listing-remote-extensions-in-vscode
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79418274
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79358284/listing-remote-extensions-in-vscode/79418274#79418274
- Question author: rozsazoltan

### Answer Markdown

It's an unplanned feature. The combination of the two flags doesn't work and won't work in the future.

They described the only solution, which I was already familiar with: I can manually query it within the VSCode terminal if VSCode is already connected to the specific remote system beforehand.

> There is no way you can get all extension installed in all remotes. But you can get all extensions for a specific remote window from the terminal inside VS Code.
> 
> * Open VS Code and Connect to a remote window
> * Open the terminal
> * `code --list-extensions` list all local and remote extensions for that remote.
> <hr>
>
> Source: [`microsoft/vscode` #239491](https://github.com/microsoft/vscode/issues/239491#issuecomment-2639748922)
