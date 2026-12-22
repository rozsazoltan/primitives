# Stack Overflow Question 79401500 — Answers

- Question ID: 79401500
- Question title: Inter font not working on Safari and causing strange spacing
- Question URL: https://stackoverflow.com/questions/79401500/inter-font-not-working-on-safari-and-causing-strange-spacing
- Question author: Giuliano Maradei
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79401892
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79401500/inter-font-not-working-on-safari-and-causing-strange-spacing/79401892#79401892
- Question author: Giuliano Maradei

### Answer Markdown

You're specifying too many incorrect fallback fonts. If Inter doesn't load, Apple devices will use Apple Color Emoji, which contains only emojis and no characters. On non-Apple devices, it's likely that Noto Color Emoji will be loaded instead. You need to declare the Inter font using @font-face to ensure it's available on all devices:

* [Customizing your theme: `@font-face`](https://tailwindcss.com/docs/font-family#customizing-your-theme) - TailwindCSS v4 Docs
* [`@font-face` directive](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face) - MDN Docs

```css
@font-face {
  font-family: Inter;
  font-style: normal;
  font-weight: 200 700;
  font-display: swap;
  src: url("/path/to/Inter.woff2") format("woff2");
}
```

* [`Hello World` with Noto Color Emoji](https://fonts.google.com/noto/specimen/Noto+Color+Emoji?preview.text=Hello%20World)

[![hello world with noto color emoji][1]][1]

* [How to apply a fallback font?](https://stackoverflow.com/a/41765050/15167500) - StackOverflow
* [When do emoji fonts work if listed after sans-serif?](https://stackoverflow.com/q/45602917/15167500) - StackOverlfow
* [Fallback fonts on special characters](https://stackoverflow.com/a/11395694/15167500) - StackOverflow

### Font configuration

Starting from TailwindCSS v4, CSS-first configurations are recommended. Legacy JavaScript-based configurations can be added using the `@config` CSS directive, like this:

* [`@config` directive](https://tailwindcss.com/docs/functions-and-directives#config-directive) - TailwindCSS v4 Docs

```css
@import "tailwindcss";
@config "../../tailwind.config.js";
```

Regardless, from v4 onwards, you can also try the CSS configurations, and it's likely that this will become the fully accepted format by v5:

* [Customizing your theme: `--font-*`](https://tailwindcss.com/docs/font-family#customizing-your-theme) - TailwindCSS v4 Docs

```
@theme {
  --font-sans:
    "Inter",
    "Apple Color Emoji",
    "Noto Color Emoji",
    "Twemoji Mozilla",
    "EmojiOne Color",
    "Android Emoji",
    "Segoe UI Emoji",
    "sans-serif"; 
}
```

  [1]: https://i.sstatic.net/oTiT1gSA.png
