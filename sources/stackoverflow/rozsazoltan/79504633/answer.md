# Stack Overflow Question 79504633 — Answers

- Question ID: 79504633
- Question title: Vercel problem when deploying my Next.js project to Vercel
- Question URL: https://stackoverflow.com/questions/79504633/vercel-problem-when-deploying-my-next-js-project-to-vercel
- Question author: Agustin Tamagnone
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79504730
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79504633/vercel-problem-when-deploying-my-next-js-project-to-vercel/79504730#79504730
- Question author: Agustin Tamagnone

### Answer Markdown

### What recommended by Vercel in this situation

It is possible that the `@tailwindcss/postcss` package, introduced in v4, was not added in the previously. Refreshing the Git cache will resolve the issue if you have correctly followed the [TailwindCSS v4 with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs) installation steps.

> ##### How to Resolve
> The build logs will indirectly point to the file that is the causing the issue. Make sure that your file's letter-casing correctly matches with its respective static imports. Also make sure that your letter-casing in your filenames and imports are identical between your repository and local machine. If you are using git, make sure `git config core.ignorecase false` is set in your environment.

* [How do I resolve a 'module not found' error?](https://vercel.com/guides/how-do-i-resolve-a-module-not-found-error) - Vercel Docs

So just use:
```none
git config core.ignorecase false
```

### Another alternative

* [How to fix Next.js Vercel deployment module not found error](https://stackoverflow.com/a/66997150/15167500) - StackOverflow

> Update `git cache`, like this:
> ```none
> git rm -r --cached .
> git add --all .
> git commit -a -m "Versioning untracked files"
> git push origin master
> ```
