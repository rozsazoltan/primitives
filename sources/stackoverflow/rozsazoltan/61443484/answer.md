# Stack Overflow Question 61443484 — Answers

- Question ID: 61443484
- Question title: How to solve "semi-colon expected" warnings (css-semicolonexpected)
- Question URL: https://stackoverflow.com/questions/61443484/how-to-solve-semi-colon-expected-warnings-css-semicolonexpected
- Question author: Kingsley F.D.
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79842825
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/61443484/how-to-solve-semi-colon-expected-warnings-css-semicolonexpected/79842825#79842825
- Question author: Kingsley F.D.

### Answer Markdown

### Stop using `@apply` in CSS modules

The problem arises because you are using `@apply` inside a CSS module or `<style>` scope blocks, which produces unexpected CSS syntax for the parsers. Although the code works, you still get a lint error that you try to fix.

I recommend not fixing the lint error, and instead stop using `@apply` inside CSS modules and `<style>` scopes.

There are performance and production size reasons for this, which the TailwindCSS creators have discussed in several places. I summarized them earlier:

* [Why stop using `@apply` in CSS modules and `<style>` blocks](https://stackoverflow.com/a/79449440/15167500)

The goal of TailwindCSS is to build a single, centralized CSS file. It is based on CSS classes designed for reuse. If you follow the appropriate use cases, you will NEVER need CSS modules or `<style>` scoped blocks, except in very extreme cases.

> A ton of confusion amongst Tailwind users comes from not realizing
> that if you are using CSS modules, or `<style>` blocks in
> Vue/Svelte/Astro, your CSS pipeline separately for every single one of
> those blocks.
> 
> 50 Vue components using `<style>` means Tailwind runs 50 separate times.
> <hr>
>
> Source: [@adamwathan](https://x.com/adamwathan/status/1890404835888910467)

In contrast, you are currently doing the opposite of this goal: you are still generating CSS classes and essentially just writing `@apply` instead of native CSS syntax. While this may look nice, it results in extra content in the production CSS.

> Essentially if you ever find yourself doing something like:
> ```css
> .btn {
>   @apply px-4 py-2 rounded bg-blue-500 text-white;
> }
> ```
> 
> Stop, slap yourself hard, once, and make a `<Button>` component instead:
> ```html
> <button class="px-4 py-2 rounded bg-blue-500 text-white">
>   <slot/>
> </button>
> ```
> 
> Source: [Moni](https://discord.com/channels/486935104384532500/486935104384532502/1417851311113764954)
