# Stack Overflow Question 79431803 — Answers

- Question ID: 79431803
- Question title: How can I convert `print:` and `screen:` variants to the new `@theme` style?
- Question URL: https://stackoverflow.com/questions/79431803/how-can-i-convert-print-and-screen-variants-to-the-new-theme-style
- Question author: Ian Vink
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79432129
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79431803/how-can-i-convert-print-and-screen-variants-to-the-new-theme-style/79432129#79432129
- Question author: Ian Vink

### Answer Markdown

From v4 onwards, the @screen variant has been removed in the CSS-first configuration and replaced with [`@custom-variant`](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive), which allows you to create any variant:

```
@custom-variant custom-screen (@media screen);
@custom-variant custom-print (@media print);
```

```
custom-screen:bg-blue-100 custom-print:bg-red-100
```

In CSS, you can use the [`@variant`](https://tailwindcss.com/docs/functions-and-directives#variant-directive) directive to reference both the default and custom variants you create.
```css
.my-element {
  background-color: white;

  @variant custom-screen {
    background-color: blue;
  }
  @variant custom-print {
    background-color: red;
  }
}
```

* [TailwindCSS @screen how to use](https://stackoverflow.com/a/79431283/15167500)

However, starting from TailwindCSS v4, the [`print`](https://tailwindcss.com/docs/hover-focus-and-other-states#print) and [orientation](https://tailwindcss.com/docs/hover-focus-and-other-states#orientation) directives have been introduced by default.

```
hidden print:block portrait:bg-blue-100 landscape:bg-red-100
```

```css
.my-element {
  background-color: white;

  @variant portrait {
    background-color: blue;
  }
  @variant landscape {
    background-color: red;
  }
}
```

If the CSS-first settings are not appealing, there is an option to use the legacy JavaScript-based configuration through the [`@config`](https://tailwindcss.com/docs/functions-and-directives#config-directive) directive.

* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500)
