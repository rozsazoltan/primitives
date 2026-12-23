# Stack Overflow Question 79282525

- Question ID: 79282525
- Title: CSP error with @crxjs/vite-plugin content scripts
- URL: https://stackoverflow.com/questions/79282525/csp-error-with-crxjs-vite-plugin-content-scripts
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using `@crxjs/vite-plugin` v1.x. Everything works perfectly with it, but when using `content_scripts`, the browser throws a CSP error despite the correct configuration:

> Refused to load the script 'chrome-extension://.../src/content.ts' because it violates the following Content Security Policy directive: "script-src 'self' 'wasm-unsafe-eval'". Note that 'script-src-elem' was not explicitly set, so 'script-src' is used as a fallback

I am experiencing the issue in Chrome 131 and Edge 131 as well.

**manifest.config.ts**
```js
export default defineManifest(async (env) => ({
  content_scripts: [{
    js: [
      'src/content.ts',
    ],
    matches: [
      'https://stackoverflow.com/*',
    ],
  }],
})
```

**vite.config.ts**
```js
import { defineConfig } from 'vite'
import { crx } from '@crxjs/vite-plugin'
import manifest from './manifest.config'

export default defineConfig({
  plugins: [
    crx({ manifest }),
  ],
})
```
