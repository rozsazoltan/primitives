# Stack Overflow Question 79899969 — Answers

- Question ID: 79899969
- Question title: How to set a custom color for Nuxt UI UChip?
- Question URL: https://stackoverflow.com/questions/79899969/how-to-set-a-custom-color-for-nuxt-ui-uchip
- Question author: m477h145h3rm53n
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79899994
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79899969/how-to-set-a-custom-color-for-nuxt-ui-uchip/79899994#79899994
- Question author: m477h145h3rm53n

### Answer Markdown

You need to use the `ui` property. TailwindCSS can detect its own class names anywhere, so `bg-emerald-900` will be included in the compiled CSS; additionally, NuxtUI will be able to apply it via `ui.base`.

```html
<UChip :ui="{ base: 'bg-emerald-900' }">
  <UButton label="btn" />
</UChip>
```

Whether `bg-emerald-900` alone is strong enough or if you also need to apply the `!important` modifier depends on the CSS layers and specificity order.

```html
<UChip :ui="{ base: 'bg-emerald-900!' }">
  <UButton label="btn" />
</UChip>
```
