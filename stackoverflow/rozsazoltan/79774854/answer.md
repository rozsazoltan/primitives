# Stack Overflow Question 79774854 — Answers

- Question ID: 79774854
- Question title: 'picker' is not recognized as a valid pseudo-element
- Question URL: https://stackoverflow.com/questions/79774854/picker-is-not-recognized-as-a-valid-pseudo-element
- Question author: Logothetic
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79774902
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79774854/picker-is-not-recognized-as-a-valid-pseudo-element/79774902#79774902
- Question author: Logothetic

### Answer Markdown

According to a reported issue in Next.js, this is a LightningCSS bug (used under the hood by TailwindCSS ([read more](https://tailwindcss.com/blog/tailwindcss-v4#simplified-installation)) and Next.js ([read more](https://nextjs.org/docs/app/api-reference/turbopack#css-and-styling))).

**Note**: _Since DaisyUI is not specifically tested on Next.js, only on TailwindCSS, it can be assumed at this point that the issue should be investigated in the Next.js version, as DaisyUI hasn't got this issue._

* [`parcel-bundler/lightningcss` PR #957 - Add support for `::picker`](https://github.com/parcel-bundler/lightningcss/pull/957)

Based on the PR merge, you need at least v1.30. You can check the installed version and why that particular version was installed:

```none
npm why lightningcss
```

* [`vercel/next.js` issue #78854 - 'picker' is not recognized](https://github.com/vercel/next.js/issues/78854)
* [`vercel/next.js` PR #79064 - Closes #78854](https://github.com/vercel/next.js/pull/79096)

Next.js shipped the mentioned PR in [v15.4.0-canary.32](https://github.com/vercel/next.js/commit/a1bd824978303bd4c81ae46250b3271c7213e46e).

Your installed version is v15.2.2 - updating to v15.4 (or latest) will likely resolve the issue.
