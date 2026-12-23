# Stack Overflow Question 79864893

- Question ID: 79864893
- Title: Tailwind classes not applied to Svelte components
- URL: https://stackoverflow.com/questions/79864893/tailwind-classes-not-applied-to-svelte-components
- Question author: Ni3dzwi3dz
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a project structure like this (some files omitted):

```lang-none
ui
├── lib
│   ├── assets
│   └── components
│       └── Button.svelte
├── routes
│   ├── +layout.svelte
│   ├── +page.svelte
│   └── layout.css
├── package.json
└── tailwind.config.js
```

With `layout.css` contents:

```lang-css
@import 'tailwindcss';
@plugin '@tailwindcss/forms';
@plugin '@tailwindcss/typography';
```

And `+layout.svelte` like:

```
<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import Button from '$lib/components/Button.svelte';

	let { children } = $props();
</script>


<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div id="navbar" class='bg-gray-800 flex items-center'>
	<img src="logo_small.png" />
	<nav>
		<ul id="menu">
			<li><Button text="Home" href="/" /></li>
			<li><Button text="About" href="/about" /></li>
			<li><Button text="Contact" href="/contact" /></li>
		</ul>
	</nav>
</div>

{@render children()}
```

And `Button.svelte` with contents:

```
<script lang="ts">
  export let onClick: () => void = () => {};
  export let text: string = '';
  export let href: string | null = null;
</script>

<style>
  @import 'tailwindcss';
@plugin '@tailwindcss/forms';
@plugin '@tailwindcss/typography';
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

Now I have a problem that Tailwind classes don't seem to alter `Button` component in any way. When I run `npm run dev` ,`Navbar` has its background changed according to Tailwind class, buttons are placed correctly as well, but `Button` has text color set to default black, and no other effects, as if Tailwind classes were not applied to it.

The `tailwind.config.js` looks like this:

```lang-js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
```
