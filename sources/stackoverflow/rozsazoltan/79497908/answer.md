# Stack Overflow Question 79497908 — Answers

- Question ID: 79497908
- Question title: Error: Cannot find module '../lightningcss.win32-x64-msvc.node'
- Question URL: https://stackoverflow.com/questions/79497908/error-cannot-find-module-lightningcss-win32-x64-msvc-node
- Question author: Hiba Youssef
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79497920
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79497908/error-cannot-find-module-lightningcss-win32-x64-msvc-node/79497920#79497920
- Question author: Hiba Youssef

### Answer Markdown

Keep in mind that TailwindCSS requires at least Node.js v20 to run.

Install the **latest Microsoft Visual C++ Redistributable** version:
* [Microsoft Visual C++ Redistributable latest supported downloads](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist?view=msvc-170)

Then restart your device, then again install TailwindCSS v4.0 and LightningCSS will work.
