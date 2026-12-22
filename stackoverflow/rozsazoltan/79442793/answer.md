# Stack Overflow Question 79442793 — Answers

- Question ID: 79442793
- Question title: Unable to get desired output for reactjs frontend project as css and fontawesome icons aren't working while running on browser
- Question URL: https://stackoverflow.com/questions/79442793/unable-to-get-desired-output-for-reactjs-frontend-project-as-css-and-fontawesome
- Question author: Dronal Bhardwaj
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79442801
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79442793/unable-to-get-desired-output-for-reactjs-frontend-project-as-css-and-fontawesome/79442801#79442801
- Question author: Dronal Bhardwaj

### Answer Markdown

The PostCSS configuration file is not `postcss.config.css`, but **`postcss.config.js`**.

* [TailwindCSS with PostCSS](https://v3.tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v3 Docs

### TailwindCSS v4

Although you primarily use v3, you mentioned that you have tried different versions as well. I'd like to draw your attention to the fact that v4 is also available. One of the groundbreaking changes in v4 is that it features automatic source detection. There is no need for the `content` setting written by wongjn. Instead, it scans all files except for the ignored ones. Additionally, there are many other changes as well, see:

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Whats changed from TailwindCSS v4](https://stackoverflow.com/a/79383884/15167500)

You mentioned that you couldn't find the CLI in v4. The reason for this is that it has been separated into a different package because the init process has been discontinued (you no longer need to run it during installation). As a result, the CLI command is only useful for those who want to install TailwindCSS natively, without PostCSS and Vite.

* [Separated CLI package;<br>Changed `npx tailwindcss` to `npx @tailwindcss/cli`;<br>Deprecated `init` process](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

Since you're using PostCSS, you don't need it anymore by default. However, if you still want to use it, you can install the @tailwindcss/cli package alongside TailwindCSS v4.

```none
npm install tailwindcss @tailwindcss/cli
```

```none
npx @tailwindcss/cli
```

* [Using TailwindCSS v4 with Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli) - TailwindCSS v4 Docs
* [Using PostCSS by separated package](https://tailwindcss.com/docs/upgrade-guide#using-postcss) - TailwindCSS v3 to v4
* [Using Tailwind CLI by separated package](https://tailwindcss.com/docs/upgrade-guide#using-tailwind-cli) - TailwindCSS v3 to v4
