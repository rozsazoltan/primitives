# Stack Overflow Question 79675495 — Answers

- Question ID: 79675495
- Question title: Invalid PostCSS Plugin found using TailwindCSS 4 and Vitest
- Question URL: https://stackoverflow.com/questions/79675495/invalid-postcss-plugin-found-using-tailwindcss-4-and-vitest
- Question author: JoeTidee
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79676077
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79675495/invalid-postcss-plugin-found-using-tailwindcss-4-and-vitest/79676077#79676077
- Question author: JoeTidee

### Answer Markdown

Your PostCSS configuration is incorrect. It seems that in one of Next.js's pull requests, they fixed the PostCSS configuration in one of their Tailwind templates according to the response, but not all templates have been updated.

* [Nextjs-Vite broken in fresh install (storybook #30878)](https://github.com/storybookjs/storybook/issues/30878#issuecomment-2743548151)
* [PR #77376 - fix: Use standard PostCSS configuration in create-next-app format for ecosystem compatibility](https://github.com/vercel/next.js/pull/77376) - **merged**
  * [`app-tw-empty/js` fixed](https://github.com/vercel/next.js/pull/77376/files#diff-57b7ae6844bf5d45d2780fcb5c610f73ddb300830b5d7594c5e0062907ebd79a)
  * [`app-tw-empty/ts` fixed](https://github.com/vercel/next.js/pull/77376/files#diff-addae35e07d9be10acb866d78ffac745439c9a2efce563ae309c3f35ca0a16d1)
  * [`app-tw/js` not fixed](https://github.com/vercel/next.js/commit/46d0af3b2ec2430c2dde3e7f2de9b7a3d434d8b8#diff-88c1d40404f8086d6d8ed9025a9a225ddbe431958fd169f4a008064ed6974000) (fixed via PR #79949)
  * [`app-tw/ts` not fixed](https://github.com/vercel/next.js/blob/canary/packages/create-next-app/templates/app-tw/ts/postcss.config.mjs) (fixed via PR #79949) - If I had to guess, this is probably what you used.
* [PR #79949 - Fix remaining PostCSS config issues (follow-up to #77376)](https://github.com/vercel/next.js/pull/79949) - **merged**
  * [`app-tw/js` fixed](https://github.com/vercel/next.js/pull/80798/files#diff-3ad87b97f5591428f39c9c69c0f4c2c3eab4181fe03315da838a655704a34270)
  * [`app-tw/ts` fixed](https://github.com/vercel/next.js/pull/80798/files#diff-88c1d40404f8086d6d8ed9025a9a225ddbe431958fd169f4a008064ed6974000)

### PostCSS Configuration

If plugins is an array, it expects functions.

**postcss.config.mjs**
```js
import tailwind from "@tailwindcss/postcss";

const config = {
  plugins: [
    tailwind(),
  ],
};

export default config;
```

If it is an object, the key defines the plugin, and additional options can be passed like this:

[**postcss.config.mjs**](https://github.com/vercel/next.js/blob/canary/packages/create-next-app/templates/app-tw-empty/ts/postcss.config.mjs#L1-L7)
```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

**Extra note**: _For TailwindCSS v4, it's important to use `.mjs`. Also, make sure your project is set to `module` type in the `package.json`._ 

### Alternative

If the `postcss.config.mjs` feels like a burden, you can also declare it in your [`package.json`](https://github.com/tailwindlabs/tailwindcss.com/blob/main/package.json#L53-L57):

```json
{
  "postcss": {
    "plugins": {
      "@tailwindcss/postcss": {}
    }
  }
}
```
