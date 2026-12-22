# Stack Overflow Question 25105736 — Answers

- Question ID: 25105736
- Question title: What is the order of precedence for CSS?
- Question URL: https://stackoverflow.com/questions/25105736/what-is-the-order-of-precedence-for-css
- Question author: Stephen
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79777221
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/25105736/what-is-the-order-of-precedence-for-css/79777221#79777221
- Question author: Stephen

### Answer Markdown

Although this is a very old but canonical collection of answers, nobody has yet mentioned `@layer`. This has been part of the CSS specification since 2022 and is supported in modern browsers.

* [`@layer` CSS at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) - MDN Docs

Since it has been available for years now, and most commonly used browser versions support it, many CSS-related systems already make use of `@layer`. For several of these systems, it can be problematic to recognize that the presence of layers, their relative strength, and the leftover unlayered styles may be the actual cause of overriding issues - even though all the older answers without layers would suggest that the last added CSS should be the strongest.

### CSS Cascade Layers

* [Can I use?](https://caniuse.com/css-cascade-layers) - Supported by Global 94.22% (Its general support is widespread enough - based on commonly used browser versions - to be a factor in CSS)

This term refers to the concept that extends the traditional CSS cascade by introducing layers.

* [Formal syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer#formal_syntax)

[![@layer priority order from highest to lowest - source: MDN Docs][1]][1]
_Source: [MDN Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer#description)_

Within individual layers and unlayered styles, the traditional override rules apply in the usual way, independently from each other. I don't want to go into these in detail again (specificity); I'd rather focus on the order of precedence between different layers and unlayered styles.

### Layer ordering

You can declare layers in advance, specifying their order from weakest to strongest:
```css
@layer theme, base, components, utilities;
``` 

In this case, the order is:
* theme, base, components, utilities, unlayered

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    @layer theme, base, components, utilities;

    p {
      color: red; /* 1st - unlayered win */
    }

    @layer utilities {
      p {
        color: green; /* 2nd */
      }
    }

    @layer theme {
      p {
        color: blue; /* 4th */
      }
    }

    @layer base {
      p {
        color: yellow; /* 3rd */
      }
    }

<!-- language: lang-html -->

    <p>Hello World</p>

<!-- end snippet -->

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    @layer theme, base, components, utilities;

    @layer utilities {
      p {
        color: green; /* 1st - without unlayered, strongest layer wins */
      }
    }

    @layer theme {
      p {
        color: blue; /* 3rd */
      }
    }

    @layer base {
      p {
        color: yellow; /* 2nd */
      }
    }

<!-- language: lang-html -->

    <p>Hello World</p>

<!-- end snippet -->

Except for a rule with a specific `!important` modifier, where the order is reversed:
* unlayered, utilities, components, base, theme

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    @layer theme, base, components, utilities;

    p {
      color: red !important; /* 3rd - weakest */
    }

    @layer utilities {
      p {
        color: green !important; /* 2nd */
      }
    }

    @layer theme {
      p {
        color: blue !important; /* 1st - when !important; order is reversed; weakest layer wins */
      }
    }

    @layer base {
      p {
        color: yellow; /* 4th - it doesn't matter because it's not !important */
      }
    }

<!-- language: lang-html -->

    <p>Hello World</p>

<!-- end snippet -->

### Layer ordering by CSS

Without a prior `@layer` order-declaration, these receive their strength according to the order of declaration. This can become relevant when a layer is used multiple times - it is always recommended to predefine the order.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    /* Without @layer theme, base, components, utilities; */

    p {
      color: red; /* 1st - unlayered win */
    }

    @layer utilities {
      p {
        color: green; /* 4th */
      }
    }

    @layer theme {
      p {
        color: blue; /* 3rd */
      }
    }

    @layer base {
      p {
        color: yellow; /* 2nd */
      }
    }

<!-- language: lang-html -->

    <p>Hello World</p>

<!-- end snippet -->

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    /* Without @layer theme, base, components, utilities; */

    @layer utilities {
      p {
        color: green; /* 3rd */
      }
    }

    @layer theme {
      p {
        color: blue; /* 2nd */
      }
    }

    @layer base {
      p {
        color: yellow; /* 1st */
      }
    }

<!-- language: lang-html -->

    <p>Hello World</p>

<!-- end snippet -->

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    /* Without @layer theme, base, components, utilities; */

    @layer utilities {
      p {
        color: green; /* 3rd (p) */
      }
    }

    @layer theme {
      p {
        color: blue; /* 2nd (p) */
      }
      
      div {
        background-color: black; /* 1st (div) */
      }
    }

    @layer base {
      p {
        color: yellow; /* 1st (p) */
      }
    }

    @layer utilities {
      div {
        background-color: green; /* 2nd (div) */
      }
    }

<!-- language: lang-html -->

    <div>
      <p>Hello World</p>
    </div>

<!-- end snippet -->

### Layer nesting

With new and increasingly nested layers, you can apply this useful system even within the layers themselves.

You can do this using CSS nesting as follows:
```css
@layer framework {
  @layer layout {
    p {
      margin-block: 1rem;
    }
  }
}
```

Or separated with a dot like this:
```css
@layer framework.layout {
  p {
    margin-block: 1rem;
  }
}
```

### Why are layers useful?

Unlike traditional unlayered styling, with layers we can propagate valid CSS to a certain extent from any part of the code.

For example, the weakest layers typically deliver so-called reset CSS, which removes the default properties of elements. On top of that, the base layer usually sets custom default properties.

Above that, additional styling can be applied - for instance, in TailwindCSS, utilities deliver their own styles in the strongest layer, and it is strongly recommended to avoid unlayered styling.

  [1]: https://i.sstatic.net/vn27kdo7.png
