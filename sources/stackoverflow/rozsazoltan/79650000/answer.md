# Stack Overflow Question 79650000 — Answers

- Question ID: 79650000
- Question title: Custom responsive container in Tailwind CSS 4.x
- Question URL: https://stackoverflow.com/questions/79650000/custom-responsive-container-in-tailwind-css-4-x
- Question author: Denis Kulagin
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79650025
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79650000/custom-responsive-container-in-tailwind-css-4-x/79650025#79650025
- Question author: Denis Kulagin

### Answer Markdown

With the `@variant` directive, you can refer to any variant, such as `dark:`, or to any breakpoint, such as `sm:`.

* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive) - TailwindCSS v4 Docs

```css
@layer components {
  .container {
    width: 100%;
    padding-left: 0;
    padding-right: 0;

    @variant sm {
      max-width: 540px;
    }
  }
}
```

And while declaring classes within a layer is reasonable, I believe using the `@utility` directive provides better compatibility, as recommended by the docs:

* [Container configuration](https://tailwindcss.com/docs/upgrade-guide#container-configuration) - TailwindCSS v3 to v4

```css
@utility container {
  width: 100%;
  padding-left: 0;
  padding-right: 0;

  @variant sm {
    max-width: 540px;
  }
}
```

Given TailwindCSS v4's high minimum browser support, `padding-inline` can be used instead of `padding-left` and `padding-right`.

* [Browser support](https://tailwindcss.com/docs/compatibility#browser-support) - TailwindCSS v4 Docs
* [CSS: `padding-inline` shorthand property](https://developer.mozilla.org/en-US/docs/Web/CSS/padding-inline) - MDN Docs

```css
@utility container {
  width: 100%;
  padding-inline: 0;

  @variant sm {
    max-width: 540px;
  }
}
```
