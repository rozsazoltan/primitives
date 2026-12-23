# Stack Overflow Question 79707732 — Answers

- Question ID: 79707732
- Question title: tailwind css version 3 to 4 upgrade
- Question URL: https://stackoverflow.com/questions/79707732/tailwind-css-version-3-to-4-upgrade
- Question author: ANANTHU C
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79707869
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79707732/tailwind-css-version-3-to-4-upgrade/79707869#79707869
- Question author: ANANTHU C

### Answer Markdown

From v4, the `content` property is removed. Instead, they're introducing automatic source detection. See more:
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

The theme.extend property is partially replaced by `@theme`. You'll need to deal with many changes and renames. For example, `screens` are now called `breakpoint`.
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500)

Important: TailwindCSS uses `rem`-based breakpoints by default. To switch to `px`-based breakpoints, it is recommended to disable the default `rem`-based breakpoints like this:
```css
@import "tailwindcss";

@theme {  
  --breakpoint-*: initial;
  --breakpoint-sm: 575px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 992px;
  --breakpoint-xl: 1200px;
  --breakpoint-2xl: 1400px;
  --breakpoint-3xl: 1900px;
}
```

You can read more about how this works here:
* [`rem` is dynamic. `px` is not. Together? Chaos.](https://rozsazoltan.vercel.app/blog/2025-05-31-rem-vs-px-based-breakpoints)

Your `max-breakpoint` values are no longer needed - v4 introduces a new utility that handles this without requiring you to declare them.
* [Targeting a breakpoint range](https://tailwindcss.com/docs/responsive-design#targeting-a-breakpoint-range)

So if you have an `xl` breakpoint defined, you can automatically use the `max-xl` utility as well. 
```html
<div class="max-xl:flex">
  <!-- ... -->
</div>
```

The `container` is simply gone because it can now be manually declared with the new `@utility` directive.
* [Container configuration](https://tailwindcss.com/docs/upgrade-guide#container-configuration)

New breakpoints have been introduced for the containers, which need to be used and declared differently:
* [Container queries](https://tailwindcss.com/docs/responsive-design#container-queries)

```html
<div class="@container">
  <div class="flex flex-col @md:flex-row">
    <!-- ... -->
  </div>
</div>
```

```css
@import "tailwindcss";
@theme {
  --container-3xl: 1440px;
}
```

Overall, after deleting your current `tailwind.config.js` file, you might need this CSS-first configuration instead:
```css
@import "tailwindcss";

@theme {
  /* Font families */
  --font-custom: "Poppins", "sans-serif";
  --font-custom-sec: "Inter", "sans-serif";
  
  /* Colors */
  --color-blk: rgba(49, 49, 49, 1);
  --color-gr: rgba(6, 166, 79, 1);
  --color-blue: rgba(144, 189, 248, 1);
  
  /* Breakpoints */
  --breakpoint-*: initial; /* because of px-based breakpoints disable default rem-based breakpoints */
  --breakpoint-sm: 575px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 992px;
  --breakpoint-xl: 1200px;
  --breakpoint-2xl: 1400px;
  --breakpoint-3xl: 1900px;

  /* Container specific breakpoints */
  --container-*: initial; /* because of px-based breakpoints disable default rem-based breakpoints */
  --container-3xl: 1440px;
}

@utility container {
  margin-inline: auto; /* center */
  padding-inline: 2rem;
}
```

So, v4 introduces so many breaking changes that it's worth reading the official upgrade guides carefully.
* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide)
* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [tag:tailwind-css-4] - [[read more]](https://stackoverflow.com/tags/tailwind-css-4/info) - (latest)
