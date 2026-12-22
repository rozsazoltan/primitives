# Stack Overflow Question 79690477

- Question ID: 79690477
- Title: How can I group namespaces by component, such as --btn-text and --btn-bg instead of --color-btn-text and --color-btn-bg?
- URL: https://stackoverflow.com/questions/79690477/how-can-i-group-namespaces-by-component-such-as-btn-text-and-btn-bg-instead
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I would like to declare default text and background colors, and then override them per component - such as for `btn-default`, `btn-primary`, `btn-secondary`, or others.

In TailwindCSS v4, I can only declare colors like this:
```css
@theme {
  --color-btn-primary: #000;
}
```

Or I can add specially scoped utility colors like this:
```css
@theme {
  --background-color-btn-primary: #000;
}
```

However, these approaches don't ensure that the color is only usable within the specific component.

I also tried creating a custom utility, but the `@utility` feature isn't mature enough yet to handle this properly.
```css
@theme {
  --btn-primary-text: #fff;
  --btn-primary-bg: #000;
}

@utility btn-* {
  color: --value(--*-text); /* Error: Undefined syntax */
  background-color: --value(--*-bg); /* Error: Undefined syntax */
}
```

How can I achieve something like this in a working, reliable way?

The context of the question can be found here on Stack Overflow:
> This approach makes us use the namespace, e.g. as you have `--color-pink`. But what if I want to have utility class like `button-background-color`. If I use the suggested approach I will have to do: `--color-button-background-color`. But then this will also become available as `text-button-background-color` right? (due to namespaces). Which does not make much sense, does it? i.e. to have text color named as background color.
>
> But what would be the official (documented) way if I want to use approach like I mentioned e.g. `button-background-color` (without it affecting other utility classes like text) and then also override it for dark theme?
>
> Source: [gmoniava's comment](https://stackoverflow.com/a/79540750/15167500#comment140537315_79540750)
