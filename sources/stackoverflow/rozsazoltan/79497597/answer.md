# Stack Overflow Question 79497597 — Answers

- Question ID: 79497597
- Question title: TTY mode is not supported on Laravel using windows
- Question URL: https://stackoverflow.com/questions/79497597/tty-mode-is-not-supported-on-laravel-using-windows
- Question author: SalimKazi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79497715
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79497597/tty-mode-is-not-supported-on-laravel-using-windows/79497715#79497715
- Question author: SalimKazi

### Answer Markdown

Windows does not natively support TTY mode. TTY mode provides an interactive command-line interface.

### Why need TTY for `php artisan db`?

The TTY ensures that user inputs passed in the command are interactively forwarded to the appropriate database engine, without the need for the database server to be present. This essentially provides a built-in server for Laravel users, but the technology offered by TTY is indispensable for this functionality.

* [`laravel/framework` PR #35304 - Laravel v8.16 (November 2020)](https://github.com/laravel/framework/pull/35304)
    * [`laravel/framework` - `DBCommand.php` line 37](https://github.com/laravel/framework/commit/d05197039c4c78ad5ced48f85fe5a4ca39199fd4#diff-828644a6623f13c7080fc4adff0435eafcece69f729868765d0ea1841cb793e4R35-R37)
* [`laravel/framework` - `./src/Illuminate/Database/Console/DbCommand.php`](https://github.com/laravel/framework/blob/151982ccf29ababb289ba182b8968144dc5eb370/src/Illuminate/Database/Console/DbCommand.php#L53)

### What can you do if you still want to use it?
Since Windows does not support TTY mode, you need to find an alternative.

[![powershell tty][1]][1]

### How can I check if I have TTY support?
It's simple. Run the `tty` command in your terminal.

### Git Bash
Git Bash supports TTY mode; give it a try. Git Bash provides a Unix-like environment on Windows, which is how it makes TTY available.

[![git bash tty][2]][2]

### Windows Subsystem for Linux (WSL)
WSL allows you to run a Linux environment within Windows without needing a separate OS installation. This means you can install a Linux distribution under Windows and manage it from the Windows command line. You can install PHP on WSL and run your Laravel project from there.

[![wsl tty][3]][3]


  [1]: https://i.sstatic.net/TM4ObxYJ.png
  [2]: https://i.sstatic.net/JgL44H2C.png
  [3]: https://i.sstatic.net/5CMrmaHO.png
