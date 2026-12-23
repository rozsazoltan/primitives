# Stack Overflow Question 76524311 — Answers

- Question ID: 76524311
- Question title: How to dynamically load markdown files into vue?
- Question URL: https://stackoverflow.com/questions/76524311/how-to-dynamically-load-markdown-files-into-vue
- Question author: Chiara Ani
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76525009
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76524311/how-to-dynamically-load-markdown-files-into-vue/76525009#76525009
- Question author: Chiara Ani

### Answer Markdown

Actually, I tried your shared code here because it seemed good. It works perfectly: [here](https://stackblitz.com/edit/vitejs-vite-d5rotp?file=vite.config.js,app.js,App.vue,README.md&terminal=dev).

```sh
error when starting dev server:
Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: No "exports" main defined
```

**The `ERR_PACKAGE_PATH_NOT_EXPORTED` always indicates a missing imported package.** Perhaps you did not install something or it was installed incorrectly?

**Please delete the `node_modules` folder and run the `npm run install` command again.**
