# Stack Overflow Question 79692652

- Question ID: 79692652
- Title: When should I use `*` and when should I use `:root, :host` as the parent selector?
- URL: https://stackoverflow.com/questions/79692652/when-should-i-use-and-when-should-i-use-root-host-as-the-parent-selecto
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'd like to refer to an earlier question's answer as a starting point.

* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)

The statement there is that in order to override variables, it's necessary to declare a parent element within the layer. That part is clear.

```css
@custom-variant dark (&:where(.dark, .dark *));

@layer theme {
  :root, :host {
    @variant dark {
      --color-clifford: #7718b0;
    }
  }
}
```

However, why don't they use `*` there?

```css
@custom-variant dark (&:where(.dark, .dark *));

@layer theme {
  * {
    @variant dark {
      --color-clifford: #7718b0;
    }
  }
}
```

What's the difference between `:root, :host`, and `*`? From what I can see, the example provided works with both declarations.

```html
<html class="dark">
  Dark mode is working
</html>
```
