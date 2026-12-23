# Stack Overflow Question 79518092 — Answers

- Question ID: 79518092
- Question title: Tailwindcss V4 How To Override Only Margin
- Question URL: https://stackoverflow.com/questions/79518092/tailwindcss-v4-how-to-override-only-margin
- Question author: starter_dev
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79518140
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79518092/tailwindcss-v4-how-to-override-only-margin/79518140#79518140
- Question author: starter_dev

### Answer Markdown

In `@theme`, only the listed namespaces exist; nothing else can be declared.

* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs
* [Spacing: margin](https://tailwindcss.com/docs/margin) - TailwindCSS v4 Docs

From v4 onwards, padding and margin have been redefined and finally equipped with dynamic calculation. This is the dynamic behavior that prompted you to ask the question, as you want to deviate from the standard. You have the option to do so by leveraging CSS features, allowing you to declare a stronger utility.

```css
@layer utilities {
  .mx-max {
    margin-inline: 100vh;
  }
}
```

From v4 onwards, this can be written using the `@utility` directive, as recommended in the documentation:

* [Adding custom utilities](https://tailwindcss.com/docs/upgrade-guide#adding-custom-utilities) - TailwindCSS v3 to v4 Upgrade Docs
* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs

```css
@utility mx-max {
  margin-inline: 100vh;
}
```

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/AiC1O0XWNY?file=css)
