# Stack Overflow Question 79885303

- Question ID: 79885303
- Title: How can I prevent Windows PowerShell from breaking my bun/npm commands
- URL: https://stackoverflow.com/questions/79885303/how-can-i-prevent-windows-powershell-from-breaking-my-bun-npm-commands
- Question author: dimitris.terzz
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a custom script in my `package.json` that commits the working tree, bumps the version of my npm package, and pushes it to the remote.
```json
{
  "scripts": {
    "bump": "git add . && npm version patch -m 'Release %s' && git push origin master --tags"
  }
}
```

However, the Windows PowerShell seems to freak out with the `&&` and throws this:
```none
PS C:\> bun run bump --patch

$ git add . && npm version patch -m 'Release %s' && git push origin master --tags --patch
warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it
'C:\Program' is not recognized as an internal or external command,
operable program or batch file.
error: script "bump" exited with code 1
```
