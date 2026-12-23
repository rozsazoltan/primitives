# Stack Overflow Question 79882598

- Question ID: 79882598
- Title: Error: Cannot find module '../lightningcss.win32-x64-msvc.node' with two different LightningCSS versions, TailwindCSS does not work
- URL: https://stackoverflow.com/questions/79882598/error-cannot-find-module-lightningcss-win32-x64-msvc-node-with-two-differe
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

There have been several similar questions, but without a reproduction they did not get meaningful answers. In some questions, the question itself does not include a reproduction, but the answers are valid for extreme cases, e.g., an incorrect `.npmrc` configuration or an outdated Microsoft Visual C++ Redistributable.

* https://stackoverflow.com/questions/79497908/error-cannot-find-module-lightningcss-win32-x64-msvc-node
  * For a long time, it seemed that updating the **Microsoft Visual C++ Redistributable** would be the solution, and in some cases an outdated version was indeed installed, but I have already completed this step.
* https://stackoverflow.com/questions/79548580/next-js-lightning-css-error-cannot-find-module-lightningcss-win32-x64-msvc-nod
  * This question is somewhat of an exception: there is a reproduction, since the step discussed here was already completed by accident, but there still wasn't a Windows-runnable package, which may have been caused by a previous incorrect `.npmrc` configuration. On Windows, the `os` parameter has no value by default; if it does, it must be either removed or set to `win32`. I've verified this, and it's not causing the problem on my end.
* https://stackoverflow.com/questions/79579729/error-cannot-find-module-lightningcss-win32-x64-msvc-node-when-running-next
* https://stackoverflow.com/questions/79357760/how-to-fix-cannot-find-module-lightningcss-win32-x64-msvc-node-error-in-native
* https://stackoverflow.com/questions/79573987/npx-tailwindcss-cli-i-src-input-css-o-src-output-css-watch

All questions of this kind appeared after the release of TailwindCSS v4 in January 2025. TailwindCSS v4 uses LightningCSS under the hood.

I discovered that I can reproduce the issue by forcing the npm package manager to install multiple different versions of LightningCSS at the same time.

As an example, I'm using Expo, which up to v54 worked with LightningCSS v1.27. In contrast, TailwindCSS v4 uses v1.30.1, and later v1.30.2, enhanced with its own patch.

```none
$ npm ls lightningcss

├─┬ @tailwindcss/postcss@4.1.18
│ └─┬ @tailwindcss/node@4.1.18
│   └── lightningcss@1.30.2
└─┬ expo@54.0.0-preview.16
  └─┬ @expo/metro-config@0.21.11
    └── lightningcss@1.27.0
```

The simultaneous presence of the two versions triggers the following error message:
> Error: Cannot find module '../lightningcss.win32-x64-msvc.node'

How can this error be resolved if two of my packages depend on different versions of LightningCSS?

Note: The error can only be triggered if different versions must necessarily be installed. So if Expo requested `^1.27` instead of a pinned `v1.27` - that is, if it accepted v1.27 or any newer version - there would be no issue, because the installation would then align with TailwindCSS v4.
