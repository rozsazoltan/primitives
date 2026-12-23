# Stack Overflow Question 79518092

- Question ID: 79518092
- Title: Tailwindcss V4 How To Override Only Margin
- URL: https://stackoverflow.com/questions/79518092/tailwindcss-v4-how-to-override-only-margin
- Question author: starter_dev
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

According to v4 docs, to override existing or define new spacing (which includes margin, padding, min-w/h, etc.) you use theme namespace:
```
--spacing-*
```

So let's say I would like to define **mx-max** to represent:
```
margin-inline: 100vh;
```

I could achieve this by including the following theme:
```css
@theme {
  --spacing-max: 100vh;
}
```

However this also overrides a default utility, for example **min-w-max**:
```
Default:
min-width: max-content;

Override:
min-width: 100vh;
```

I don't want to override other spacing utils, just margin utils. How would I achieve this, considering in previous tailwind versions you could define it in tailwind.config.js:
```js
module.exports = {
  theme: {
    extend: {
      margin: {
       'max': '100vh',
      }
    }
  }
}
```
