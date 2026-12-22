# Stack Overflow Question 79608292 — Answers

- Question ID: 79608292
- Question title: VSCode Terminal on Windows cannot resolve %UserProfile% and other quick access paths from $env:PATH
- Question URL: https://stackoverflow.com/questions/79608292/vscode-terminal-on-windows-cannot-resolve-userprofile-and-other-quick-access-p
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79612674
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79608292/vscode-terminal-on-windows-cannot-resolve-userprofile-and-other-quick-access-p/79612674#79612674
- Question author: rozsazoltan

### Answer Markdown

Well, I couldn't figure out the cause of the anomaly. To work around the issue, I added a script to my default profile that detects when a `%VAR%` value couldn't be resolved, and I handle it manually, since I can still retrieve it using `$env:VAR`.

**c:\Users\myusername\Documents\PowerShell\Microsoft.PowerShell_profile.ps1**
```
# Check if unresolved %VAR% patterns exist in PATH
if ($env:PATH -like "*`%*`%*") {
  $pathElements = $env:PATH -split ';'

  # Regex define for ...%VAR%...
  $regex = [regex]'%([^%]+)%'
  # Replace first regex match name to value
  function Resolve-FirstEnvVar {
    param (
      [string]$inputString
    )

    $converted = $inputString
    $matches = $regex.Matches($inputString)

    if ($matches.Count -gt 0) {
      $varName = $matches[0].Groups[1].Value
      $envVar = Invoke-Expression "echo `$env:$varName"

      if ($envVar) {
        $converted = $converted -replace [regex]::Escape($matches[0].Value), $envVar
      }
    }

    return $converted
  }

  $modifiedPath = @()
  foreach ($item in $pathElements) {
    $converted = $item

    # Loop through the matches within each path element
    do {
      $converted = Resolve-FirstEnvVar -inputString $converted
    } while ($converted -like "*`%*`%*")  

    $modifiedPath += $converted
  }

  $env:PATH = $modifiedPath -join ';'
}
```

Now, in the VSCode terminal, when I run `echo $env:PATH`, the variables are resolved in the result of `$env:PATH`:
```
C:\Program Files\PowerShell\7;C:\WINDOWS\system32;C:\WINDOWS;C:\WINDOWS\System32\Wbem;...;
C:\Users\myusername\example
```
