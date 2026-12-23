# Stack Overflow Question 79628481 — Answers

- Question ID: 79628481
- Question title: CSS-first Google Font declaration doesn't work with @theme
- Question URL: https://stackoverflow.com/questions/79628481/css-first-google-font-declaration-doesnt-work-with-theme
- Question author: Aarav Raj
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79628631
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79628481/css-first-google-font-declaration-doesnt-work-with-theme/79628631#79628631
- Question author: Aarav Raj

### Answer Markdown

In CSS, lines are ended with a semicolon. In your example, you ended one line with a comma and the other with nothing at all, so you made a syntax error, which is why your code doesn't run.

This is how it should be declared:
```css
@import url('https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
@import "tailwindcss";

@theme {
  --font-Lato: "Lato";
  --font-PlayfairDisplay: "Playfair Display";
}
```

* [Customizing your theme with `--font-*` theme namespace](https://tailwindcss.com/docs/font-family#customizing-your-theme) - TailwindCSS v4 Docs

Just like with the native CSS font-family property, here you can also declare so-called fallback fonts, separated by commas. The order determines the priority.

For example, in the example you mentioned:
```css
/* Declate with TailwindCSS */
@theme {
  --font-sans: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
}

/* or in native CSS */
.font-sans {
  font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
}
```

When using `.font-sans`, the browser will first try to load the `ui-sans-serif` font. If for some reason it's not available, it will fall back to `system-ui`, and so on, all the way to `Noto Color Emoji`. For instance, macOS and Windows systems have different default font names available, so they're typically all listed. What's missing on one system might be present on another, and so on.

Or, if for some reason your user's browser can't load your custom `Lato` font, you can specify a default `sans-serif` font that activates the system’s default sans-serif typeface on any machine.

```css
@import url('https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
@import "tailwindcss";

@theme {
  --font-Lato: "Lato", sans-serif;
  --font-PlayfairDisplay: "Playfair Display", sans-serif;
}
```

* [CSS property: `font-family`](https://developer.mozilla.org/en-US/docs/Web/CSS/font-family) - MDN Docs
