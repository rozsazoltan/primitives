# Stack Overflow Question 79692652 — Answers

- Question ID: 79692652
- Question title: When should I use `*` and when should I use `:root, :host` as the parent selector?
- Question URL: https://stackoverflow.com/questions/79692652/when-should-i-use-and-when-should-i-use-root-host-as-the-parent-selecto
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79692653
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79692652/when-should-i-use-and-when-should-i-use-root-host-as-the-parent-selecto/79692653#79692653
- Question author: rozsazoltan

### Answer Markdown

We're essentially defining the acceptable parent element.

### `* { ... }`

Using `*` tells the CSS engine that the values declared by the `@variant`s can be accepted anywhere. For example, if your website is set to a light theme but you apply a dark class to a specific `<div>`, the declarations will take effect inside the nested content of that div - even though the overall site isn't in dark mode. In other words, the dark theme would apply locally within that component.

**Source CSS**
```css
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-clifford: #bf79ea;
}

@layer theme {
  * {
    @variant dark {
      --color-clifford: #7718b0;
    }
  }
}
```

**Generated CSS**
```css
@layer theme {
  :root, :host {
    --color-clifford: #bf79ea; /* by @theme */
  }
  * {
    &:where(.dark, .dark *) {
      --color-clifford: #7718b0; /* by @layer > * > @variant dark */
    }
  }
}
```

**Example**
```html
<html class="dark">
  Dark mode is working
</html>
```

```html
<html>
  There's no dark mode here, the base color is applied
  <div class="dark">And here, nested dark mode is working</div>
</html>
```

### `:root, :host { ... }`

On the other hand, with `:root, :host`, the dark-themed variables will only apply when the dark class is explicitly added to the DOM or shadow DOM root. So, adding a dark class somewhere within the page won't unintentionally (or due to a typo) turn parts of the site dark.

**Source CSS**
```css
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-clifford: #bf79ea;
}

@layer theme {
  :root, :host {
    @variant dark {
      --color-clifford: #7718b0;
    }
  }
}
```

**Generated CSS**
```css
@layer theme {
  :root, :host {
    --color-clifford: #bf79ea; /* by @theme */

    &:where(.dark, .dark *) {
      --color-clifford: #7718b0; /* by @layer > :root,:host > @variant dark */
    }
  }
}
```

**Example**
```html
<html class="dark">
  Dark mode is working
</html>
```

```html
<html>
  There's no dark mode here, the base color is applied
  <div class="dark">And here, nested dark mode is NOT working</div>
</html>
```

Therefore, if you don't intend to support multiple themes simultaneously within your site, I recommend sticking with `:root, :host` declarations. These selectors are also where the default color variables are typically defined.
