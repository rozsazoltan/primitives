# Stack Overflow Question 79632017 — Answers

- Question ID: 79632017
- Question title: Porting complex custom breakpoint from tailwind.config.js to tailwind.css
- Question URL: https://stackoverflow.com/questions/79632017/porting-complex-custom-breakpoint-from-tailwind-config-js-to-tailwind-css
- Question author: MassivePenguin
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79632078
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79632017/porting-complex-custom-breakpoint-from-tailwind-config-js-to-tailwind-css/79632078#79632078
- Question author: MassivePenguin

### Answer Markdown

These weren't best breakpoints in v3 either. In v4, the API has become more consistent. Use the `@custom-variant` directive to declare any special variants.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [List of default variants](https://tailwindcss.com/docs/hover-focus-and-other-states#quick-reference) - TailwindCSS v4 Docs
* [How to use special breakpoints from TailwindCSS v4?](https://stackoverflow.com/a/79431283/15167500) - StackOverflow

```css
@theme {
  --breakpoint-xxs: 300px;
  --breakpoint-xs: 400px;
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 926px;
  --breakpoint-xl: 1080px;
  --breakpoint-xxl: 1280px;
  --breakpoint-2xl: 1560px;
}

@custom-variant desktop-nav (@media (min-width: 800px) and (min-height: 520px));
@custom-variant landscape-mobile-tablet (@media (max-width: 1024px) and (orientation: landscape));
```

Pro tip: Since you're using `px`-based breakpoints, it's a good idea to disable all default `rem`-based breakpoints. TailwindCSS can't account for the relationship between `rem` and `px` during the compiled CSS generation - which makes sense, because `rem` is a dynamic value in production. As a result, Tailwind might treat even `1rem` as a stronger (higher) breakpoint than `999px`, since it can't resolve the actual size during build time.

* [Removing default breakpoints](https://tailwindcss.com/docs/responsive-design#removing-default-breakpoints) - TailwindCSS v4 Docs

```css
@theme {
  --breakpoint-*: initial;
  --breakpoint-xxs: 300px;
  --breakpoint-xs: 400px;
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 926px;
  --breakpoint-xl: 1080px;
  --breakpoint-xxl: 1280px;
  --breakpoint-2xl: 1560px;
}

@custom-variant desktop-nav (@media (min-width: 800px) and (min-height: 520px));
@custom-variant landscape-mobile-tablet (@media (max-width: 1024px) and (orientation: landscape));
```
