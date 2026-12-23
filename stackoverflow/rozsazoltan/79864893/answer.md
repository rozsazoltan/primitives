# Stack Overflow Question 79864893 — Answers

- Question ID: 79864893
- Question title: Tailwind classes not applied to Svelte components
- Question URL: https://stackoverflow.com/questions/79864893/tailwind-classes-not-applied-to-svelte-components
- Question author: Ni3dzwi3dz
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79864895
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79864893/tailwind-classes-not-applied-to-svelte-components/79864895#79864895
- Question author: Ni3dzwi3dz

### Answer Markdown

There are several issues with the question. The first is the incorrect use of `tailwind.config.js`. You are mistakenly assuming that it is required, but in v4 it does nothing by itself and is not needed by default. This is followed by importing Tailwind into scoped CSS, which is incorrect and only forces Tailwind CSS to be generated multiple times.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)

### Installation

The third issue is that you are not using a plugin. Starting with v4, you must use either the Vite, PostCSS, or CLI plugin. Since you are using Svelte, I assume you are using it with Vite, so you need to install the Tailwind CSS Vite plugin in `vite.config.js`:

* https://tailwindcss.com/docs/installation/framework-guides/sveltekit

```none
npm install tailwindcss @tailwindcss/vite
```

**vite.config.ts**
```js
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit(),
  ],
});
```

If my assumption is incorrect, then the remaining alternatives are PostCSS or the CLI, and you can find the installation instructions for those in the documentation as well.
* https://tailwindcss.com/docs/installation/using-vite
* https://tailwindcss.com/docs/installation/using-postcss
* https://tailwindcss.com/docs/installation/tailwind-cli

Required project changes:

**layout.css** (This was already fine in the question as well.)
```css
@import 'tailwindcss';
@plugin '@tailwindcss/forms';
@plugin '@tailwindcss/typography';
```

**Button.svelte** (There is no need for re-importing here; instead, you need to ship `layout.css` globally.)
```html
<script lang="ts">
  export let onClick: () => void = () => {};
  export let text: string = '';
  export let href: string | null = null;
</script>

<style>
</style>

{#if href}
  <a href={href} class="bg-[#64001E] rounded-md px-4 py-2 text-white hover:bg-[#4a0015] transition-colors inline-block">
    {text}
  </a>
{:else}
  <button on:click={onClick} class="bg-[#64001E] rounded-md px-4 py-2 text-white hover:bg-[#4a0015] transition-colors">
    {text}
  </button>
{/if}
```

### Configuration

Instead of `tailwind.config.js`, a CSS-first configuration was introduced, and there are many answers about this on Stack Overflow:

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500)
  * [Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?](https://github.com/tailwindlabs/tailwindcss/discussions/19020)
  * [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
  * [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)
  * [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)
  * [How to use custom color themes in TailwindCSS v4 - `@layer theme` & `@variant dark`](https://stackoverflow.com/a/79499827/15167500)
  * [How to can create (functional) utilities with `@utility` without plugin](https://stackoverflow.com/a/79771971/15167500)
* [Tailwind CSS v4 - Unknown at rule @plugin, @custom-variant, @theme, @utility, @variant, @apply, @source, @reference in global.css](https://stackoverflow.com/a/79513027/15167500)

There is no need to declare a `content` property in a CSS-first configuration. Automatic source detection has made this unnecessary since v4, but it can be manually overridden, extended, or paths can be excluded. In fact, the entire feature can even be completely disabled, though it is enabled by default.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
  * [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)
