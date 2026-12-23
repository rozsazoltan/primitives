# Stack Overflow Question 76590443 — Answers

- Question ID: 76590443
- Question title: GitHub Pages can't see my project correctly
- Question URL: https://stackoverflow.com/questions/76590443/github-pages-cant-see-my-project-correctly
- Question author: Norbert
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76591460
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76590443/github-pages-cant-see-my-project-correctly/76591460#76591460
- Question author: Norbert

### Answer Markdown

### Github Pages

GitHub Pages can display static webpages. Therefore, you will need the production version of your code, which you can build and upload to the [dist](https://github.com/Moorroww/FrontEndMentor-DevJobs/tree/main/dist) folder of your repository.

### Solution: automatically build production and deploy

Need configure your Github Action for this repository.

#### Step # 1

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

#### Step # 2

Generate a new file to `/.github/workflows` as `deploy.yml`.

- use [actions/checkout](https://github.com/actions/checkout) for can run actions
- use [actions/setup-node](https://github.com/actions/setup-node) for can use node.js and npm
- use [peaceiris/actions-gh-pages](https://github.com/peaceiris/actions-gh-pages) for can update Github Page

Add configuration: 

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

### Step # 3

Commit and push your new `deploy.yml`.

### Step # 4

Visit your GitHub repository in your browser, then click on the "Actions" tab. Here, you should see the workflow labeled "Deploy to GitHub Pages" that starts after the push. Wait until the workflow successfully completes.

It's generate your production version and deploy it to Github Pages.

### Step # 5

Open your Github Pages static application:

`https://<github-username>.github.io/<repository-name>/`

### Summary

Now, if you make changes to the source code (dev) and push them, GitHub Actions will compile your production code and update your GitHub Pages site after a short period of time.
