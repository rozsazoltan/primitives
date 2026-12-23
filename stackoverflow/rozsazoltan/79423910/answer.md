# Stack Overflow Question 79423910 — Answers

- Question ID: 79423910
- Question title: TailwindCSS dark mode can't change <html> or add class="dark" tag on production
- Question URL: https://stackoverflow.com/questions/79423910/tailwindcss-dark-mode-cant-change-html-or-add-class-dark-tag-on-production
- Question author: Edvard Åkerberg
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79423955
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79423910/tailwindcss-dark-mode-cant-change-html-or-add-class-dark-tag-on-production/79423955#79423955
- Question author: Edvard Åkerberg

### Answer Markdown

### TailwindCSS v3

It seems that you're using TailwindCSS v3, but looking at the v4 documentation. In v3, the `dark: "media"` means that the dark mode is enabled based on the browser's `prefers-color-scheme` setting. To enable it with the `.dark` class, set the configuration to `dark: "class"`.

Starting from v3.4.1, you should use the `selector` setting instead of `class` for the same functionality.

* [Dark Mode](https://v3.tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v3 Docs
* [`prefers-color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme) - MDN Docs

### TailwindCSS v4

* [How to use custom color themes (e.g. dark or more) in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)

If you're using v4, you should review the new CSS-first configuration instead of the legacy JavaScript-based configuration. This is how you can set it so that the `dark:` selector works with the `.dark` class:

```css
@custom-variant dark (&:where(.dark, .dark *));
```
```html
<html class="dark">
  <body>
    <div class="bg-white dark:bg-black">
      <!-- ... -->
    </div>
  </body>
</html>
```

And you can also set it to use `data-theme`, like this:

```css
@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
```
```html
<html data-theme="dark">
  <body>
    <div class="bg-white dark:bg-black">
      <!-- ... -->
    </div>
  </body>
</html>
```

* [Using a data attribute: `@custom-variant`](https://tailwindcss.com/docs/dark-mode#using-a-data-attribute)
* [With system theme support](https://tailwindcss.com/docs/dark-mode#with-system-theme-support)
