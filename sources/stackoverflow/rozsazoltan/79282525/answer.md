# Stack Overflow Question 79282525 — Answers

- Question ID: 79282525
- Question title: CSP error with @crxjs/vite-plugin content scripts
- Question URL: https://stackoverflow.com/questions/79282525/csp-error-with-crxjs-vite-plugin-content-scripts
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79282526
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79282525/csp-error-with-crxjs-vite-plugin-content-scripts/79282526#79282526
- Question author: rozsazoltan

### Answer Markdown

The error occurs in v1.x starting from Chrome 130+. This fix has only been added in the v2.x, which is still in beta. Using v2.0.0-beta.26 or higher resolves the issue on Chrome 130+.

```
npm install --save-dev @crxjs/vite-plugin@beta
pnpm i -D @crxjs/vite-plugin@beta
```

* [crxjs/chrome-extension-tools issue #918](https://github.com/crxjs/chrome-extension-tools/issues/918#issuecomment-2441547925) - GitHub
* [Pre-release: @crxjs/vite-plugin@2.0.0-beta.26](https://github.com/crxjs/chrome-extension-tools/releases/tag/%40crxjs%2Fvite-plugin%402.0.0-beta.26) - GitHub
