# Stack Overflow Question 79491725

- Question ID: 79491725
- Title: Why does `npm create vite@latest my-app -- --template react -y` trigger the npm warning: "Unknown CLI config --template"?
- URL: https://stackoverflow.com/questions/79491725/why-does-npm-create-vitelatest-my-app-template-react-y-trigger-the-npm
- Question author: Vishal Ravanank
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to create a new React app using Vite with the following command from [Vite official site](https://vite.dev/guide/):

```none
npm create vite@latest my-react-js-app -- --template react -y
```

However, I get this warning:

> npm WARN Unknown cli config "--template"

The command does not execute as expected. How can I fix this issue?

System details:
- Node.js version: v22.14.0
- NPM version: v11.2.0
- OS: Windows 10 Pro
- Vite: v6.2.0

I also tried running:

```none
npm create vite@latest my-react-js-app --template react
```

but the issue persists.

How can I resolve this and properly create a Vite React project in a single command without being prompted to select the framework (vanilla, Vue, React, etc.) and the variant (JavaScript or TypeScript) I want to use for my app?
