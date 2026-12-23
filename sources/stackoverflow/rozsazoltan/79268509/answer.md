# Stack Overflow Question 79268509 — Answers

- Question ID: 79268509
- Question title: How to disable indentation guides in Visual Studio Code?
- Question URL: https://stackoverflow.com/questions/79268509/how-to-disable-indentation-guides-in-visual-studio-code
- Question author: Deivison
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79269345
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79268509/how-to-disable-indentation-guides-in-visual-studio-code/79269345#79269345
- Question author: Deivison

### Answer Markdown

The `editor.stickyScroll.enabled` setting introduced in [February 2024 (version 1.87)](https://code.visualstudio.com/updates/v1_87#_editor-sticky-scroll) should be set to `false`.

If you want to disable the same behavior on tree views, there is a separate setting available since [January 2024 (version 1.86)](https://code.visualstudio.com/updates/v1_86#_sticky-scroll-in-tree-views), where you need to set `workbench.tree.enableStickyScroll` to `false`.

* [User and Workspace Settings](https://code.visualstudio.com/docs/getstarted/settings) - VSCode Docs
* [How to open Visual Studio Code's `settings.json` file](https://stackoverflow.com/a/65909052/15167500) - StackOverflow answer
* [Sticky Scroll](https://code.visualstudio.com/docs/getstarted/userinterface#_sticky-scroll) - VSCode Docs
* [VSCode 1.86 line of code started following me in split at top of screen as I scroll. Why?](https://stackoverflow.com/a/77768983/15167500) - StackOverflow answer: It's not an answer aimed at turning it off, but it might be useful regarding the topic.

Note: Based on the title is completely different from the content of the question. Although you mentioned that this didn't work, I would clarify that the `editor.guides.indentation` setting, or "Indentation Guides", controls the vertical guide lines, not the sticky header. However, if you really want to disable it, set it to `false`.

* [Indent guides](https://code.visualstudio.com/docs/getstarted/userinterface#_indent-guides) - VSCode Docs
* [Default indent line guide in Visual Studio Code?](https://stackoverflow.com/a/70364023/15167500) - StackOverflow answer
