# Stack Overflow Question 79899969

- Question ID: 79899969
- Title: How to set a custom color for Nuxt UI UChip?
- URL: https://stackoverflow.com/questions/79899969/how-to-set-a-custom-color-for-nuxt-ui-uchip
- Question author: m477h145h3rm53n
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Given the [Nuxt UI Chip](https://ui.nuxt.com/docs/components/chip) component having a `color` property accepting fixed colors.

I'm calculating a heatmap color ranging from the Tailwind colors `"bg-transparent"` to `"bg-emerald-900"` but how can I apply them?

The `color` prop does not accept them and `class="bg-emerald-900"` sets the content background color.

Is there a way to set the `ui` prop with that custom color?

Given this [sandbox](https://stackblitz.com/edit/nuxt-starter-dx2jprjc?file=app.vue)

This is not possible

```vue
    <UChip color="bg-emerald-900">
      <UButton label="btn" />
    </UChip>
```

neither this

```vue
    <UChip class="bg-emerald-900">
      <UButton label="btn" />
    </UChip>
```
