# Stack Overflow Question 79608292

- Question ID: 79608292
- Title: VSCode Terminal on Windows cannot resolve %UserProfile% and other quick access paths from $env:PATH
- URL: https://stackoverflow.com/questions/79608292/vscode-terminal-on-windows-cannot-resolve-userprofile-and-other-quick-access-p
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In other terminals with PS 7, the variables are resolved in the result of `$env:PATH`:
```
C:\Program Files\PowerShell\7;C:\WINDOWS\system32;C:\WINDOWS;C:\WINDOWS\System32\Wbem;...;
C:\Users\myusername\example
```

In the VSCode terminal, when I run `echo $env:PATH`, the variables are not resolved:
```
%SystemRoot%\system32;%SystemRoot%;%SystemRoot%\System32\Wbem;...;
%UserProfile%\example
```

I believe the lack of resolution is causing the issue where the `test.ps1` script located in the `%UserProfile%\example` folder (i.e., `C:\Users\myusername\example`) is not accessible in the VSCode terminal.

How can I make sure that VSCode correctly handles the variables in `$env:PATH`? When I print `echo $env:UserProfile`, the path is correct:
```
C:\Users\myusername
```

I can still access `test.ps1` through the direct path: `C:\Users\myusername\example\test.ps1`.

### Updated

I ran the mentioned `cmd /c "echo ^[%path:;=^]&echo.^[%^]"` command separately in Windows Terminal and VSCode Terminal.

|Windows Terminal|VSCode Terminal|
|---|---|
|[C:\WINDOWS\system32]<br>[C:\WINDOWS]<br>[C:\WINDOWS\System32\Wbem]<br>[C:\WINDOWS\System32\WindowsPowerShell\v1.0]<br>[C:\WINDOWS\System32\OpenSSH]<br>[c:\Program Files\PowerShell\7]<br>[C:\WINDOWS\system32]<br>[C:\WINDOWS]<br>[C:\WINDOWS\System32\Wbem]<br>[C:\WINDOWS\System32\WindowsPowerShell\v1.0]<br>[C:\WINDOWS\System32\OpenSSH]<br>[c:\Program Files\PowerShell\7]<br>...<br>[C:\Users\myusername\example]|[C:\WINDOWS\system32]<br>[C:\WINDOWS]<br>[C:\WINDOWS\System32\Wbem]<br>[C:\WINDOWS\System32\WindowsPowerShell\v1.0]<br>[C:\WINDOWS\System32\OpenSSH]<br>[c:\Program Files\PowerShell\7]<br>[%SystemRoot%\system32]<br>[%SystemRoot%]<br>[%SystemRoot%\System32\Wbem]<br>[%SystemRoot%\System32\WindowsPowerShell\v1.0]<br>[%SystemRoot%\System32\OpenSSH]<br>[c:\Program Files\PowerShell\7]<br>...<br>[%UserProfile%\example]|

The path and file I mentioned as an example for global access is just a representative case. From what I've observed, I can access anything with a fixed path, but I can't access anything from VSCode that includes a `%Variable%` in the path. 

However, everything works perfectly on Windows, in both PowerShell and CMD within Windows Terminal - except in the VSCode Terminal. For example, even `winget.exe` doesn't work in the VSCode Terminal, despite the fact that `%UserProfile%\AppData\Local\Microsoft\WindowsApps` is part of the `PATH`, and `winget.exe` is present in that folder and works flawlessly elsewhere.
