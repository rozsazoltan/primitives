# Stack Overflow Question 79883073 — Answers

- Question ID: 79883073
- Question title: Vite not building Tailwind v4 CSS
- Question URL: https://stackoverflow.com/questions/79883073/vite-not-building-tailwind-v4-css
- Question author: Jason Ye
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79883322
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79883073/vite-not-building-tailwind-v4-css/79883322#79883322
- Question author: Jason Ye

### Answer Markdown

Tailwind CSS does not work directly with `style.css`; instead, it generates CSS from it, so it's important that SvelteKit references it dynamically, as the documentation suggests, via the `+layout.svelte` file.

* https://tailwindcss.com/docs/installation/framework-guides/sveltekit

**+layout.svelte**
```html
<script>
  let { children } = $props();
  import "../style.css";
</script>
{@render children()}
```
