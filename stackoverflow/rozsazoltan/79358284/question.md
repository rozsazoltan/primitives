# Stack Overflow Question 79358284

- Question ID: 79358284
- Title: Listing Remote extensions in VSCode
- URL: https://stackoverflow.com/questions/79358284/listing-remote-extensions-in-vscode
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I know that this is how I can query the extensions in my VSCode installed on Windows:

```
code --list-extensions
```

However, this only lists the "local", the extensions installed on Windows. How can I list the extensions installed on the Remote WSL repository opened and used with the VSCode installed on Windows, from the command line?

If I open the remote system in VSCode using the `code --remote="..."` command, and then issue the `list-extensions` command inside VSCode, it correctly lists the extensions installed on the remote system. However, I need to achieve the same thing from the Windows command line, so I thought I'd try this (which seemed logical), but it doesn't work, and it lists the local Windows extensions instead:

```
code --remote="wsl+MyDistroName" --list-extensions
```
