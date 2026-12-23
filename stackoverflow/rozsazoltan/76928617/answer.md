# Stack Overflow Question 76928617 — Answers

- Question ID: 76928617
- Question title: Github Pages only shows me a blank page
- Question URL: https://stackoverflow.com/questions/76928617/github-pages-only-shows-me-a-blank-page
- Question author: Alperen Karslı
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76929134
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76928617/github-pages-only-shows-me-a-blank-page/76929134#76929134
- Question author: Alperen Karslı

### Answer Markdown

### Solution

Need to define your base on Vite.

```js
// vite.config.js

export default defineConfig({
  build: {
    base: process.env.NODE_ENV === 'production' ? '/reponame/' : '/',
    // Other build configuration options...
  },
})
```

Or can use relative default path - i prefer to it for Github Page -

```js
// vite.config.js

export default defineConfig({
  build: {
    base: './',
    // Other build configuration options...
  },
})
```

After deploy, open your Github Pages static application:

`https://<github-username>.github.io/<repository-name>/`

### More information
- [Github Pages Quickstart](https://docs.github.com/en/pages/quickstart) - Github Docs
- [Deploy static Vite app](https://vitejs.dev/guide/static-deploy.html) - Vite Docs
- [Github Pages can't see my project correctly](https://stackoverflow.com/questions/76590443/github-pages-cant-see-my-project-correctly/76591460#76591460) - StackOverflow answer
- [Github Pages configure publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) - Github Docs
<br><br>
- [Vite Deploy Demo](https://github.com/sitek94/vite-deploy-demo) - Github Repository
