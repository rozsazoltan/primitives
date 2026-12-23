# Stack Overflow Question 79356004 — Answers

- Question ID: 79356004
- Question title: In VS Code enable to write text in a column after the EOL
- Question URL: https://stackoverflow.com/questions/79356004/in-vs-code-enable-to-write-text-in-a-column-after-the-eol
- Question author: Alex
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79356014
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79356004/in-vs-code-enable-to-write-text-in-a-column-after-the-eol/79356014#79356014
- Question author: Alex

### Answer Markdown

No. Unfortunately, Virtual Space has been a long-requested implementation:

* [microsoft/vscode #13960 issue](https://github.com/microsoft/vscode/issues/13960) - Virtual Space is not implemented
* **[microsoft/vscode #228680 PR](https://github.com/microsoft/vscode/pull/228680)** - Implement Virtual Space (I just quickly went through the topic, it's a theoretically working PR, but it has been waiting for a merge for a long time. It seems the team doesn't consider it as important as the AI features.)
* [microsoft/vscode #5402 issue](https://github.com/microsoft/vscode/issues/5402) - Improved column selection (Alt + Select)

<kbd>Shift</kbd><kbd>Alt</kbd> can do something like this:

[![enter image description here][1]][1]

But this is not what you're looking for. And it doesn't work anymore from the end of the line:

[![enter image description here][2]][2]


  [1]: https://i.sstatic.net/YwmaREx7.png
  [2]: https://i.sstatic.net/TMghHKdJ.png
