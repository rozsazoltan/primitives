# Stack Overflow Question 66614875 — Answers

- Question ID: 66614875
- Question title: How can I enable TailwindCSS IntelliSense outside of "className"?
- Question URL: https://stackoverflow.com/questions/66614875/how-can-i-enable-tailwindcss-intellisense-outside-of-classname
- Question author: fruxo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79561549
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/66614875/how-can-i-enable-tailwindcss-intellisense-outside-of-classname/79561549#79561549
- Question author: fruxo

### Answer Markdown

As others mentioned, for displaying hints when passing parameters in functions, up until v0.14.9, could only reference them using regex by `classRegex`. However, from v0.14.10 onward, this was extended with a simpler `classFunctions` setting.

### From TailwindCSS IntelliSense v0.14.10

```json
{
  "tailwindCSS.classFunctions": ["cntl"]
}
```
* [PR #1258: Add `tailwindCSS.classFunctions` setting](https://github.com/tailwindlabs/tailwindcss-intellisense/pull/1258)
* [Avaliable from v0.14.10 (2025-03-20)](https://github.com/tailwindlabs/tailwindcss-intellisense/releases/tag/v0.14.10)

[![example][1]][1]

* [Displaying color boxes next to the TailwindCSS class names indicating the color, anywhere such as in class or className attributes](https://stackoverflow.com/a/79561483/15167500) - StackOverflow


  [1]: https://i.sstatic.net/iVM7Viqj.png
