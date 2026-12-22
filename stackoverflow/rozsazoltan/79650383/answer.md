# Stack Overflow Question 79650383 — Answers

- Question ID: 79650383
- Question title: Create React App (CRA): Shadcn framework looks weird
- Question URL: https://stackoverflow.com/questions/79650383/create-react-app-cra-shadcn-framework-looks-weird
- Question author: SCH361
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79650919
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79650383/create-react-app-cra-shadcn-framework-looks-weird/79650919#79650919
- Question author: SCH361

### Answer Markdown

### TailwindCSS v4

If you follow the linked guide, you will install TailwindCSS v4. In your question, you're trying to configure it with `tailwind.config.js`, but in v4 this is discontinued and replaced by a new CSS-first configuration.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

From v4 onward, there is no need for the `content` property or source declarations, as automatic source detection has been introduced.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

To complete the installation, you should know that from v4 the `@tailwind` directive is also discontinued. Instead, you can integrate Tailwind CSS v4 with Shadcn using PostCSS like this:

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow
* [Error Installing Shadcn UI and Tailwind CSS in React.js Project with Vite](https://stackoverflow.com/a/79394025/15167500) - StackOverflow
* [Separated PostCSS plugin for TailwindCSS](https://stackoverflow.com/a/79415114/15167500) - StackOverflow

```none
npm uninstall postcss-import autoprefixer
npm install tailwindcss @tailwindcss/postcss postcss
```

**./postcss.config.mjs** (starting from v4, it's important to use `.mjs` instead of `.js`)
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  }
}
```

**./src/index.css**
```css
@import "tailwindcss";
```

### TailwindCSS v3

To use TailwindCSS v3, you need to follow the legacy documentation:

* [Install Shadcn with TailwindCSS v3](https://v3.shadcn.com/docs/installation/manual) - Shadcn v3 Docs
