# Stack Overflow Question 79513015

- Question ID: 79513015
- Title: Tailwind CSS v4 - Unknown at rule @plugin, @custom-variant, @theme, @utility, @variant, @apply, @source, @reference in global.css
- URL: https://stackoverflow.com/questions/79513015/tailwind-css-v4-unknown-at-rule-plugin-custom-variant-theme-utility-v
- Question author: Moazzam Sonu
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Tailwind CSS v4 in my Next.js project and getting the following errors in globals.css:

> Unknown at rule @plugin css(unknownAtRules)<br>
> Unknown at rule @custom-variant css(unknownAtRules)<br>
> Unknown at rule @theme css(unknownAtRules)<br>
> Unknown at rule @utility css(unknownAtRules)<br>
> Unknown at rule @variant css(unknownAtRules)<br>
> Unknown at rule @apply css(unknownAtRules)<br>
> Unknown at rule @source css(unknownAtRules)<br>
> Unknown at rule @reference css(unknownAtRules)

Here is my globals.css file:
```css
@import "tailwindcss";

@plugin "tailwindcss-animate";

@custom-variant dark (&:is(.dark *));

@theme inline {
  /* theme customization */
}
```

![enter image description here][1]


  [1]: https://i.sstatic.net/z1jP4DV5.png
