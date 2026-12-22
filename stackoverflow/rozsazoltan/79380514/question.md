# Stack Overflow Question 79380514

- Question ID: 79380514
- Title: Tailwind CSS: "npm error could not determine executable to run"
- URL: https://stackoverflow.com/questions/79380514/tailwind-css-npm-error-could-not-determine-executable-to-run
- Question author: DHEERAJ KUMAR
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've been using Tailwind CSS for my projects for a long time.
Starting my new project, I installed the package and created the `tailwind.config.js` file via the command `npx tailwindcss init -p`, as I'm used to.
But then I ran into an unexpected error – npm can't find the executable called by `npx tailwindcss`, even though I installed it.

Reproducing the error message is as simple as running the following two commands from the root of the project :

```none
$ npm install -D tailwindcss
$ npx tailwindcss init -p

  npm error could not determine executable to run
  npm error A complete log of this run can be found in:
  ...
```

[![npm error - executable is missing.][1]][1]

[1]: https://i.imgur.com/Lmau5et.png
"npm error - executable is missing."

Why am I running into this error when it used to work before?
