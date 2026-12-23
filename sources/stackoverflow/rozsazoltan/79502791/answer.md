# Stack Overflow Question 79502791 — Answers

- Question ID: 79502791
- Question title: How to change Daisyui's built-in theme with custom colors?
- Question URL: https://stackoverflow.com/questions/79502791/how-to-change-daisyuis-built-in-theme-with-custom-colors
- Question author: Халиука Б.
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79507135
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79502791/how-to-change-daisyuis-built-in-theme-with-custom-colors/79507135#79507135
- Question author: Халиука Б.

### Answer Markdown

**Important**: _Using outdated directives can cause TailwindCSS not to generate the compiled CSS. I believe that removing the `@tailwind` directives and the `tailwind.config.js` will resolve your issue._

### Breaking changes from TailwindCSS v4

DaisyUI v5 was necessary to introduce support for TailwindCSS v4. TailwindCSS v4 introduced many breaking changes. For example, the `@tailwind` directives became deprecated, and you can remove them from your code.

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

From TailwindCSS v4 onwards, there is no need for a `tailwind.config.js` file; instead, CSS-first directives are preferred.

* [New configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

Related:
* [What's changed in TailwindCSS v4](https://stackoverflow.com/a/79383884/15167500) - StackOverflow

Now that we've cleared that up, let's see how you can customize the light and dark themes in DaisyUI using CSS-first.

### How to customize themes in DaisyUI v5

* [Customize DaisyUI components](https://daisyui.com/docs/customize/) - DaisyUI v5 Docs
* [Example custom components](https://play.tailwindcss.com/L2yalFmJcY) - DaisyUI v5 Playground

With the `@plugin` directive, you can implement DaisyUI into your project. Here, you can define the main settings for DaisyUI, such as the themes. However, you no longer customize the themes here.

```css
@import "tailwindcss";

@plugin "daisyui" {
  themes: light --default, dark --prefersdark;
}
```

To customize the themes, you need to load the `daisyui/theme` plugin for each theme. This opens up the option to customize the specific theme

```css
@plugin "daisyui/theme" {
  name: "light";
  default: true;
  /* ... */
}

@plugin "daisyui/theme" {
  name: "dark";
  prefersdark: true;
  /* ... */
}
```

* [Working playground with light and dark themes](https://play.tailwindcss.com/OiVsjuwYAS?file=css)

Note: _You are doing these correctly. However, the colors for your light and dark themes are identical, and both will result in the same dark theme._

Since you no longer need to use tailwind.config.js, custom themes must also be integrated into the CSS file, like this:

```css
@import "tailwindcss";

@plugin "daisyui" {
  themes: light --default, dark --prefersdark, mycustomtheme;
}

@plugin "daisyui/theme" {
  name: "light";
  default: true;
  /* ... */
}

@plugin "daisyui/theme" {
  name: "dark";
  prefersdark: true;
  /* ... */
}

@plugin "daisyui/theme" {
  name: "mycustomtheme";
  /* ... */
}
```

Starting from DaisyUI v5, you no longer need to manually edit the `daisyui/theme` plugin. Instead, you can use the Theme Generator, from which, after selecting the appropriate settings, you can retrieve the CSS code:

* [Theme Generator](https://daisyui.com/theme-generator/) - DasyiUI v5

[![theme generator from daisyui v5][1]][1]


  [1]: https://i.sstatic.net/LBMkO1dr.png
