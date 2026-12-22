# Stack Overflow Question 79938380

- Question ID: 79938380
- Title: Making base color utility class in Tailwind
- URL: https://stackoverflow.com/questions/79938380/making-base-color-utility-class-in-tailwind
- Question author: Jurakin
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Based on the Tailwind 4 [source code](https://github.com/tailwindlabs/tailwindcss/blob/c00da894dd2df10b5a01acfc20837e25e46b2ec5/packages/tailwindcss/src/utilities.ts#L6382), `--value(--color-*-50)` is not a valid syntax. But I would really like to make something similar to this:

```lang-css
@import "tailwindcss";

@utility base-* {
  --base-50: --value(--color-*-50);
  --base-100: --value(--color-*-100);
  --base-200: --value(--color-*-200);
  --base-300: --value(--color-*-300);
  --base-400: --value(--color-*-400);
  --base-500: --value(--color-*-500);
  --base-600: --value(--color-*-600);
  --base-700: --value(--color-*-700);
  --base-800: --value(--color-*-800);
  --base-900: --value(--color-*-900);
  --base-950: --value(--color-*-950);
}

@theme {
  --color-base-50: var(--base-50);
  --color-base-100: var(--base-100);
  --color-base-200: var(--base-200);
  --color-base-300: var(--base-300);
  --color-base-400: var(--base-400);
  --color-base-500: var(--base-500);
  --color-base-600: var(--base-600);
  --color-base-700: var(--base-700);
  --color-base-800: var(--base-800);
  --color-base-900: var(--base-900);
  --color-base-950: var(--base-950);
}
```

So I can then use `base` color in components:

```lang-html
<div class="base-amber">
<h1 class="base-950">Lorem Ipsum</h1>
</div>
```

I don't want to hard-code about 20 valid Tailwind colors into the CSS.
