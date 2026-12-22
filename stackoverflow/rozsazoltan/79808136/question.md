# Stack Overflow Question 79808136

- Question ID: 79808136
- Title: How to define custom Tailwind variants for media breakpoints?
- URL: https://stackoverflow.com/questions/79808136/how-to-define-custom-tailwind-variants-for-media-breakpoints
- Question author: Paul Razvan Berg
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am working on migrating a code base from Styled Components to Tailwind v4.

To avoid introducing breaking changes to our design, I want to continue using the same media breakpoints and media queries, which are different from the default values in Tailwind

From the docs on [adding custom variants](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-variants), I can see that I can use the `@custom-variant` directive.

But, can I use that for defining custom media breakpoints?

e.g. like this:

```css
@custom-variant max-xs (@media (max-width: 375px));
@custom-variant max-sm (@media (max-width: 576px));
@custom-variant max-md (@media (max-width: 768px));
```

Is this valid Tailwind syntax?

If not, how can I create custom media queries in Tailwind v4?
