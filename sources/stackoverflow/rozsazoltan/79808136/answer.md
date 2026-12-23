# Stack Overflow Question 79808136 — Answers

- Question ID: 79808136
- Question title: How to define custom Tailwind variants for media breakpoints?
- Question URL: https://stackoverflow.com/questions/79808136/how-to-define-custom-tailwind-variants-for-media-breakpoints
- Question author: Paul Razvan Berg
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79808150
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79808136/how-to-define-custom-tailwind-variants-for-media-breakpoints/79808150#79808150
- Question author: Paul Razvan Berg

### Answer Markdown

### Use default breakpoint system

I see that you'd like to define your breakpoints using pixel-based values. It's important to note that TailwindCSS uses rem-based breakpoints by default, so it's recommended to completely disable them using the following:
* [rem is dynamic. px is not. Together? Chaos.](https://rozsazoltan.vercel.app/blog/2025-05-31-rem-vs-px-based-breakpoints)
* [How to remove default breakpoints](https://tailwindcss.com/docs/responsive-design#removing-default-breakpoints)
```css
@theme {
  --breakpoint-*: initial;
}
```

Basically, you can define a custom breakpoint using the `--breakpoint-*` namespace, but it strictly follows the mobile-first approach:
* [How to use custom breakpoints](https://tailwindcss.com/docs/responsive-design#customizing-your-theme)
```css
@theme {
  --breakpoint-*: initial;
  --breakpoint-xs: 375px;
  --breakpoint-sm: 576px;
  --breakpoint-md: 768px;
}
```

For these, the corresponding `max-{breakpoint}` pairs you mentioned are automatically generated.
* [Breakpoint range (new from v4)](https://tailwindcss.com/docs/responsive-design#targeting-a-breakpoint-range)

It's important to note that these max breakpoints use the `<` relation by default, not `<=`.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --breakpoint-*: initial;
      --breakpoint-xs: 375px;
      --breakpoint-sm: 576px;
      --breakpoint-md: 768px;
    }
    </style>

    <div class="size-32 max-md:bg-amber-500 bg-sky-500"></div>

<!-- end snippet -->

### Declare custom variants

A completely custom variant that behaves like a breakpoint should be created in a similar way to how you attempted:
* [How to make TailwindCSS v4 desktop-first breakpoints](https://stackoverflow.com/a/79607480/15167500)

So what you wrote is valid, but it's not the default approach.
