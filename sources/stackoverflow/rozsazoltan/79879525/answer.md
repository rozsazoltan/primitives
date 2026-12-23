# Stack Overflow Question 79879525 — Answers

- Question ID: 79879525
- Question title: Installing the TailwindCSS Vite plugin with Vite 8 - peer vite@"^5.2.0 || ^6 || ^7" from @tailwindcss/vite@4.1
- Question URL: https://stackoverflow.com/questions/79879525/installing-the-tailwindcss-vite-plugin-with-vite-8-peer-vite5-2-0-6
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79879526
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79879525/installing-the-tailwindcss-vite-plugin-with-vite-8-peer-vite5-2-0-6/79879526#79879526
- Question author: rozsazoltan

### Answer Markdown

## From v4.2.2 onward

On March 12, 2026, Vite 8 was officially released.

* https://vite.dev/blog/announcing-vite8#vite-8-0-is-out

From v4.2.2 released on March 18, 2026, official support for Vite 8 has been introduced, among other improvements, so you only need to start with v4.2.2.

* https://github.com/tailwindlabs/tailwindcss/releases/tag/v4.2.2

**package.json**
```json
{
  "dependencies": {
    "vite": "^8",
    "tailwindcss": "^4.2.2",
    "@tailwindcss/vite": "^4.2.2"
  },
}
```

**vite.config.ts**
```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})
```

## v4.2.1 or earlier versions

#### Vite 8 with `@tailwindcss/vite`

I haven't verified it, but if the Vite API changes, the behavior of `@tailwindcss/vite` may change, become unpredictable, or break. For that reason, I'd treat it with some caution. In practice, however, it's the same installation step mentioned in the documentation, with one small override using a forced install to push dependencies that aren't compatible with Vite 8 alongside Vite 8.

**package.json**
```json
{
  "dependencies": {
    "vite": "^8",
    "tailwindcss": "^4",
    "@tailwindcss/vite": "^4"
  },
  "overrides": {
    "@tailwindcss/vite": {
      "vite": "^8"
    }
  }
}
```

**vite.config.ts**
```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})
```

References:
* [`tailwindlabs/tailwindcss` discussion #19624](https://github.com/tailwindlabs/tailwindcss/discussions/19624)
* [Installing the TailwindCSS Vite plugin with Vite 7 - peer vite@"^5.2.0 || ^6" from @tailwindcss/vite@4.1](https://stackoverflow.com/q/79677732/15167500)

#### Vite 8 with `@tailwindcss/postcss`

The Vite plugin is much more efficient, but in case of API breakages, `@tailwindcss/postcss` can be used as a fallback.

**package.json**
```json
{
  "dependencies": {
    "vite": "^8",
    "postcss": "^8",
    "tailwindcss": "^4",
    "@tailwindcss/postcss": "^4"
  },
}
```

**vite.config.ts**
```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/postcss'

export default defineConfig({
  css: {
    postcss: {
      plugins: [
        tailwindcss(),
      ],
    },
  },
})
```
