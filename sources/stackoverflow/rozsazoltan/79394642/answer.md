# Stack Overflow Question 79394642 — Answers

- Question ID: 79394642
- Question title: non-removable extra whitespace formatting after a colon, which creates an error in VSCode
- Question URL: https://stackoverflow.com/questions/79394642/non-removable-extra-whitespace-formatting-after-a-colon-which-creates-an-error
- Question author: jj j
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79394997
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79394642/non-removable-extra-whitespace-formatting-after-a-colon-which-creates-an-error/79394997#79394997
- Question author: jj j

### Answer Markdown

VSCode doesn’t do this on its own. You’re likely using an extension that’s causing this behavior. Use the bisect option to identify which extension is causing the issue and see if the functionality works perfectly without it:

*  [Resolving extension issues with bisect](https://code.visualstudio.com/blogs/2021/02/16/extension-bisect)

If the issue does not occur without any extensions, Bisect will start adding the extensions one by one and will always ask if the problem still exists. At this point, you check and press "yes" if the problem persists or "no" if it doesn’t. In the end, it will tell you which extension you identified as causing the issue and which ones did not.

If you only use 1-2 extensions, you can simply disable them manually and check manually as well.

By the way, there are similar auto-insert features, but I don't think any of them would add a space after a colon typed in the middle of HTML code.

* [VSCode inserts space after comment sequence](https://stackoverflow.com/q/75353100/15167500) - StackOverflow
* [How can Vscode insert a whitespace automatically after autocomletion?](https://stackoverflow.com/a/55444435/15167500) - StackOverflow
