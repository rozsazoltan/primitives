# Stack Overflow Question 79639600 — Answers

- Question ID: 79639600
- Question title: Tailwind v4 spacing utilities (space-x-*, space-y-*) broken on mobile Safari but work on desktop
- Question URL: https://stackoverflow.com/questions/79639600/tailwind-v4-spacing-utilities-space-x-space-y-broken-on-mobile-safari-but
- Question author: user30642762
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79640132
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79639600/tailwind-v4-spacing-utilities-space-x-space-y-broken-on-mobile-safari-but/79640132#79640132
- Question author: user30642762

### Answer Markdown

The `space-x-*` utility applies the following CSS code:
```css
.space-x-4 {
  :where(& > :not(:last-child)) {
    --tw-space-x-reverse: 0;
    margin-inline-start: calc(calc(var(--spacing) * 4) * var(--tw-space-x-reverse));
    margin-inline-end: calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-x-reverse)));
  }
}
```

The version number presents several pitfalls here - by the way, TailwindCSS is recommended for at least Safari 16.4 -.

* [Compatibility: Browser support](https://tailwindcss.com/docs/compatibility#browser-support) - TailwindCSS v4 Docs

Analyzing the CSS code, the following version dependencies apply:

* [CSS selector: `:where` - From Safari 14](https://caniuse.com/?search=%3Awhere) - Can I Use?
* [CSS selector: `:not` - From Safari 9](https://caniuse.com/?search=%3Anot) - Can I Use?
* [CSS nesting - From Safari 17.2 (Partially from Safari 16.5)](https://caniuse.com/css-nesting) - Can I Use?

So the lack of CSS nesting can be a significant influencing factor. In Safari 15, for example (where it wasn't supported at all), your issue could be triggered.

Let's take a look at how the compiled CSS code for the `space-x-*` utility looked in v3:

```css
.space-x-4 > :not([hidden]) ~ :not([hidden]) {
  --tw-space-x-reverse: 0;
  margin-right: calc(1rem * var(--tw-space-x-reverse));
  margin-left: calc(1rem * calc(1 - var(--tw-space-x-reverse)));
}
```

Much more compatible with older browsers. If you insist on using Tailwind CSS v4 - which requires at least Safari 16.4 - and still want to support older browsers for the `space-(x/y)-*` utility, you can integrate it like this - overriding the original:

**Note**: _I overrode it with a small workaround: the utility only generates CSS variables, and then I applied the variable values to the children's margins using proper CSS syntax._

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility space-x-* {
      --tw-space-x-reverse: 0;  
      --tw-space-x-margin-left: calc(calc(var(--spacing) * --value(integer)) * var(--tw-space-x-reverse));
      --tw-space-x-margin-right: calc(calc(var(--spacing) * --value(integer)) * calc(1 - var(--tw-space-x-reverse)));
      --tw-space-x-margin-left: calc(--value([*])  * var(--tw-space-x-reverse));
      --tw-space-x-margin-right: calc(--value([*])  * calc(1 - var(--tw-space-x-reverse)));
    }
    @utility space-y-* {
      --tw-space-y-reverse: 0;
      --tw-space-y-margin-top: calc(calc(var(--spacing) * --value(integer)) * var(--tw-space-y-reverse));
      --tw-space-y-margin-bottom: calc(calc(var(--spacing) * --value(integer)) * calc(1 - var(--tw-space-y-reverse)));
      --tw-space-y-margin-top: calc(--value([*])  * var(--tw-space-y-reverse));
      --tw-space-y-margin-bottom: calc(--value([*])  * calc(1 - var(--tw-space-y-reverse)));
    }

    @layer utilities {
      [class*="space-x-"] > :not(:last-child) {
        margin-left: var(--tw-space-x-margin-left);
        margin-right: var(--tw-space-x-margin-right);
      }

      [class*="space-y-"] > :not(:last-child) {
        margin-top: var(--tw-space-y-margin-top);
        margin-bottom: var(--tw-space-y-margin-bottom);
      }
    }
    </style>

    <div class="flex space-x-4 py-20 justify-center">
      <div class="w-10 bg-red-500">01</div>
      <div class="w-10 bg-fuchsia-400">02</div>
      <div class="w-10 bg-green-400">03</div>
    <div>

<!-- end snippet -->

Or simply use `gap-*` instead:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex gap-x-4 py-20 justify-center">
      <div class="w-10 bg-red-500">01</div>
      <div class="w-10 bg-fuchsia-400">02</div>
      <div class="w-10 bg-green-400">03</div>
    <div>

<!-- end snippet -->

But one thing is certain: if you want to remain compatible with older browsers, using v4 is definitely not a good decision, as it builds on more modern baselines in the long run.

So, using `gap` is recommended; but it's better to switch back to v3 if you want to stay compatible with older browsers.
