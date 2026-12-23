# Stack Overflow Question 79561509 — Answers

- Question ID: 79561509
- Question title: Add custom theme spacing to unocss for tailwind 4 preset
- Question URL: https://stackoverflow.com/questions/79561509/add-custom-theme-spacing-to-unocss-for-tailwind-4-preset
- Question author: Arseniy
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79561728
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79561509/add-custom-theme-spacing-to-unocss-for-tailwind-4-preset/79561728#79561728
- Question author: Arseniy

### Answer Markdown

If you check with the F12 developer tools, the `.text-very-cool` class is actually created like this:

```css
:root, :host {
  --colors-very-cool: #0ff;
}

.text-very-cool {
  color: color-mix(in oklch, var(--colors-very-cool) var(--un-text-opacity), transparent);
}
```

But this way, the basic syntax of CSS doesn't allow the code to run:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root, :host {
      --colors-very-cool: #0ff;
    }

    .text-very-cool {
      color: color-mix(in oklch, var(--colors-very-cool) var(--un-text-opacity), transparent);
    }

<!-- language: lang-html -->

    <div class="text-very-cool">Example</div>

<!-- end snippet -->

The reason for this is:

> `--un-text-opacity` is not defined

### Solution

The perfect solution would be a fallback 100% value, which should be reported to Unocss:

```
var(--un-text-opacity, 100%)
```

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root, :host {
      --colors-very-cool: #0ff;
    }

    .text-very-cool {
      color: color-mix(in oklch, var(--colors-very-cool) var(--un-text-opacity, 100%), transparent);
    }

<!-- language: lang-html -->

    <div class="text-very-cool">Example</div>

<!-- end snippet -->

In the meantime, declare a variable like this in your own CSS with a 100% value:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root, :host {
      --colors-very-cool: #0ff;
      --un-text-opacity: 100%;
    }

    .text-very-cool {
      color: color-mix(in oklch, var(--colors-very-cool) var(--un-text-opacity), transparent);
    }

<!-- language: lang-html -->

    <div class="text-very-cool">Example</div>

<!-- end snippet -->
