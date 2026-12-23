# Stack Overflow Question 69761621 — Answers

- Question ID: 69761621
- Question title: PostCSS error "tailwindcss requires PostCSS 8" when npm start
- Question URL: https://stackoverflow.com/questions/69761621/postcss-error-tailwindcss-requires-postcss-8-when-npm-start
- Question author: Chi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79918971
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/69761621/postcss-error-tailwindcss-requires-postcss-8-when-npm-start/79918971#79918971
- Question author: Chi

### Answer Markdown

### From Tailwind CSS v4 onwards

Starting from v4, the TailwindCSS package has separated the PostCSS and CLI modules - which are not needed by everyone - into dedicated packages: `@tailwindcss/postcss` and `@tailwindcss/cli`.

For installation, `@tailwindcss/postcss` is required from v4 onwards, which in tested with PostCSS v8.4.

Conclusion: **From v4 onwards, using PostCSS 8.x is a minimum requirement**.

* [Get started TailwindCSS with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs

```
npm install tailwindcss @tailwindcss/postcss postcss
```

### Deprecated Create React App

> #### Deprecated
>
> Create React App was one of the key tools for getting a React project up-and-running in 2017-2021, it is now in long-term stasis and we recommend that you migrate to one of React frameworks documented on [Start a New React Project](https://react.dev/learn/start-a-new-react-project).
>
> If you are following a tutorial to learn React, there is still value in continuing your tutorial, but we do not recommend starting production apps based on Create React App.
> <hr>
> 
> Source: [`facebook/create-react-app`](https://github.com/facebook/create-react-app/blob/main/README.md)
