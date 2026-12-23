# Stack Overflow Question 78935921 — Answers

- Question ID: 78935921
- Question title: In printed view does not apply responsive styles
- Question URL: https://stackoverflow.com/questions/78935921/in-printed-view-does-not-apply-responsive-styles
- Question author: Farhan Ali
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79773446
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78935921/in-printed-view-does-not-apply-responsive-styles/79773446#79773446
- Question author: Farhan Ali

### Answer Markdown

[Wongjn perfectly captured the essence](https://stackoverflow.com/a/78935948/15167500). The [`print` variant](https://tailwindcss.com/docs/hover-focus-and-other-states#print) also works in v4. If it's not important for the `lg` breakpoint to also apply to `print`, then repeating is still a simple solution:

```html
<p class="print:hidden lg:hidden">
  Hello
</p>
```

However, the alternative solution looks different in v4. The `tailwind.config.js` has been deprecated, and instead, a CSS-first configuration was introduced. Here, breakpoints (such as `lg`) can be overridden under the `--breakpoint-*` namespace, but they now only accept static `min-width` values.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500)
* [How to declare `screens` in v4 - #18983](https://github.com/tailwindlabs/tailwindcss/discussions/18983#discussioncomment-14487743)

```css
@theme {
  --breakpoint-lg: 1024px;
}
```

**Note**: _This is no longer an alternative, because it does not accept a special expression._

Therefore, starting from v4, the alternative solution is to use [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) to associate a special rule with the `lg:` variant. This change may affect how [breakpoint-range](https://tailwindcss.com/docs/responsive-design#targeting-a-breakpoint-range) works, so `max-lg` might not behave as intended.

So I would apply both `--breakpoint-lg` and `@custom-variant lg`:

**Input (recommended)**
```css
@theme {
  --breakpoint-lg: 1024px;
}

@custom-variant lg (@media (width >= 1024px), print);
```

**Generated CSS** (See: [Tailwind Play](https://play.tailwindcss.com/OLRldyMCOz?file=css))
```css
.max-lg\:hidden {
  @media (width < 1024px) {
    display: none;
  }
}
.lg\:hidden {
  print {
    display: none;
  }
  @media (width >= 1024px) {
    display: none;
  }
}
```

Some related question:
* [How can I convert `print:` and `screen:` variants to the new `@theme` style?](https://stackoverflow.com/a/79432129/15167500)
* [How to extend breakpoints (screens) with new?](https://stackoverflow.com/a/79519807/15167500)
* [How to make TailwindCSS v4 desktop-first breakpoints](https://stackoverflow.com/a/79607480/15167500)

If you don't apply `--breakpoint-lg`, the difference between `lg` and `max-lg` will become inconsistent:

**Input**
```css
@custom-variant lg (@media (width >= 1024px), print);
```

**Generated CSS** (See: [Tailwind Play](https://play.tailwindcss.com/YgZGDcivvG?file=css))
```css
.max-lg\:hidden {
  /* Since you didn't override --breakpoint-lg with your own value, it defaults to 64rem. */
  @media (width < 64rem) {
    display: none;
  }
}
.lg\:hidden {
  print {
    display: none;
  }
  @media (width >= 1024px) {
    display: none;
  }
}
```
