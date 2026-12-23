# Stack Overflow Question 79529583

- Question ID: 79529583
- Title: I installed tailwindcss and tried to start dev server but it gives me an error instead on react
- URL: https://stackoverflow.com/questions/79529583/i-installed-tailwindcss-and-tried-to-start-dev-server-but-it-gives-me-an-error-i
- Question author: Victor Keuchler
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

When I want to start my dev server the terminal gives me this error instead: 

```
failed to load config from E:\Code\tailtests\vite.config.ts
error when starting dev server:
Error: Cannot find module '../lightningcss.win32-x64-msvc.node'
- E:\Code\tailtests\node_modules\lightningcss\node\index.js
    at Function._resolveFilename (node:internal/modules/cjs/loader:1405:15)
    at defaultResolveImpl (node:internal/modules/cjs/loader:1061:19)
    at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1066:22)
    at Function._load (node:internal/modules/cjs/loader:1215:37)
    at TracingChannel.traceSync (node:diagnostics_channel:322:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:235:24)
    at Module.require (node:internal/modules/cjs/loader:1491:12)
    at require (node:internal/modules/helpers:135:16)
    at Object.<anonymous> (E:\Code\tailtests\node_modules\lightningcss\node\index.js:22:22)
    at Module._compile (node:internal/modules/cjs/loader:1734:14)
```
Are there any solutions to fix this error? I tried to reinstall lightningcss and I tried some other things but none of them worked.

I installed tailwindcss properly like on the website. I also installed it the same way on my laptop and it works on it but on my pc it wont work for some reason.
