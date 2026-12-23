# Stack Overflow Question 79546091

- Question ID: 79546091
- Title: Screen Orientation Lock
- URL: https://stackoverflow.com/questions/79546091/screen-orientation-lock
- Question author: ENIAC
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm working on a small project in order to learn `TS`/`JS` and `Pixi JS`. And came up with the following problem I cannot find the solution (or, at least, explanation) for.

Per the reference, there is the [`lock()`][1] method for the screen orientation. However, when I try to use it, I get the error `TS2339: Property 'lock' does not exist on type 'ScreenOrientation'.` in `VS Code` during the build stage. Moreover, the `VS Code`'s drop-down menu doesn't list the `lock()` method. However, it provides the `unlock()` method.

[![VS Code][2]][2]

**Question:** How to fix that issue?

  [1]: https://developer.mozilla.org/en-US/docs/Web/API/ScreenOrientation/lock
  [2]: https://i.sstatic.net/T3s6CTJj.png
