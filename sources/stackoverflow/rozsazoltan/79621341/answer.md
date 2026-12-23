# Stack Overflow Question 79621341 — Answers

- Question ID: 79621341
- Question title: How to use a variable from a script tag in Astro component in the HTML of the same Astro component
- Question URL: https://stackoverflow.com/questions/79621341/how-to-use-a-variable-from-a-script-tag-in-astro-component-in-the-html-of-the-sa
- Question author: meez
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79621354
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79621341/how-to-use-a-variable-from-a-script-tag-in-astro-component-in-the-html-of-the-sa/79621354#79621354
- Question author: meez

### Answer Markdown

### Declaring TailwindCSS classes in a way that makes it clear what you mean

If I understand correctly, this is TailwindCSS. TailwindCSS doesn’t generate CSS at runtime; instead, it generates it ahead of time based on the class names written in the file. It's not capable of interpreting infinite possibilities with variables.

> #### Don't use props to build class names dynamically
> ```js
> function Button({ color, children }) {
>   return <button className={`bg-${color}-600 hover:bg-${color}-500 ...`}>{children}</button>;
> }
> ```
>
> Instead, map props to complete class names that are statically detectable at build-time:
>
> #### Always map props to static class names
> ```js
> function Button({ color, children }) {
>   const colorVariants = {
>     blue: "bg-blue-600 hover:bg-blue-500",
>     red: "bg-red-600 hover:bg-red-500",
>   };
>   return <button className={`${colorVariants[color]} ...`}>{children}</button>;
> }
> ```

* [**Dynamic class names**](https://tailwindcss.com/docs/detecting-classes-in-source-files#dynamic-class-names) - TailwindCSS v4 Docs
* [Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties) - MDN Docs

Instead, declare a TailwindCSS class with a variable, and set the variable value with JavaScript.


**TailwindCSS v4**

* [When to use inline styles](https://tailwindcss.com/docs/styling-with-utility-classes#when-to-use-inline-styles) - TailwindCSS v4 Docs
* [Using a CSS variable](https://tailwindcss.com/docs/list-style-image#using-a-css-variable) - TailwindCSS v4 Docs

```html
<div class=`hidden lg:block pt-(--height)` style=`--height: ${height}px;`>...</div>
```

**TailwindCSS v3**

* [When to use inline styles](https://tailwindcss.com/docs/styling-with-utility-classes#when-to-use-inline-styles) - TailwindCSS v4 Docs
* [Variables in arbitrary values](https://tailwindcss.com/docs/upgrade-guide#variables-in-arbitrary-values) - TailwindCSS v3 to v4 upgrade guide
* [CSS: `var()`](https://developer.mozilla.org/en-US/docs/Web/CSS/var) - MDN Docs

```html
<div class=`hidden lg:block pt-[var(--height)]` style=`--height: ${height}px;`>...</div>
```

### Alternative without TailwindCSS classes

Or simply provide the styling in native CSS:

* [When to use inline styles](https://tailwindcss.com/docs/styling-with-utility-classes#when-to-use-inline-styles) - TailwindCSS v4 Docs

```html
<div class=`hidden lg:block` style=`padding-top: ${height}px;`>...</div>
```

**Note**: _I'm not a professional Astro fan, but it seemed like this was more of a TailwindCSS dynamic name issue rather than an Astro one._
