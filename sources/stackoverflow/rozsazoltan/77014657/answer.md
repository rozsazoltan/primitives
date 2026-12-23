# Stack Overflow Question 77014657 — Answers

- Question ID: 77014657
- Question title: TailwindCSS @screen how to use
- Question URL: https://stackoverflow.com/questions/77014657/tailwindcss-screen-how-to-use
- Question author: Luke
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79431283
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77014657/tailwindcss-screen-how-to-use/79431283#79431283
- Question author: Luke

### Answer Markdown

### From TailwindCSS v4 onwards

The use of `@screen` will be deprecated. Instead, the globally introduced `@variant` can be used to define any variant or a combination of multiple variants. See:

* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive) - TailwindCSS v4 Docs

```css
.my-element {
  display: hidden;

  @variant lg {
    display: block;
  }
}
```

But as I mentioned, this new directive is not only useful for screen, but for anything else as well—in fact, it can even be nested.

```css
/* my-element = bg-white dark:hover:bg-black */
.my-element {
  background: white;

  @variant dark {
    @variant hover {
      background: black;
    }
  }
}
```

Moreover, with the new `@custom-variant` directive, you can create your own directives by simply defining when they should be valid. For example, the `lg` variant is valid by default for screen widths of at least `1024px`.

Similarly, you can create an `md-to-lg` variant that applies between `768px and 1024px`. Or, you can define a completely different variant that only becomes valid when the parent element has the `.coffee` class.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs

```css
@custom-variant md-to-lg (@media (width >= 768px) and (width <= 1024px));
/* or can use theme() function */
@custom-variant lg-to-3xl (@media (width >= theme(--breakpoint-lg)) and (width <= theme(--breakpoint-3xl)));
/* or can use other rules */
@custom-variant theme-coffee (&:where(.coffee, .coffee *));

/* my-element = w-[500px] bg-white xs:w-[600px] md-to-lg:w-[1000px]
                lg-to-3xl:w-[1500px] dark:black dark:hover:bg-[#555]
                theme-coffee:bg-[brown] */
.my-element {
  width: 500px;
  background: white;

  /* from XS to overwrite -- it's default variant */
  @variant xs {
    width: 600px;
  }
  /* from MD to LG -- it's custom variant */
  @variant md-to-lg {
    width: 1000px;
  }
  /* from LG to 3XL -- it's custom variant */
  @variant lg-to-3xl {
    width: 1500px;
  }

  /* when dark theme activated -- it's default variant */
  @variant dark {
    background: black;

    @variant hover {
      background: #555;
    }
  }

  /* when coffee theme activated -- it's custom variant */
  @variant theme-coffee {
    background: brown;
  }
}
```

Returning to the code mentioned in the question, in v4 it could look like this:

[![live demo][1]][1]

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant only-sm-or-md (@media (width >= theme(--breakpoint-sm)) and (width <= theme(--breakpoint-md)));

    .my-element {
      background: blue;
      
      @variant only-sm-or-md {
        background: green;
      }
    }
    </style>

    Click the "Full page" button
    <div class="hidden only-sm-or-md:block">block only in (sm or md)</div>
    <div class="my-element only-sm-or-md:hover:!bg-red-500">blue by default; green only (sm or md)</div>

<!-- end snippet -->

Related examples for `@variand` and `@custom-variant` directives:
* [How to access all the direct children of a div in TailwindCSS?](https://stackoverflow.com/a/79426418/15167500)
* [Change CSS custom property value depending on theme in Tailwind v4](https://stackoverflow.com/a/79386856/15167500)
* [Conditionally use utility class in TailwindCSS](https://stackoverflow.com/a/79394126/15167500)
* [Can I apply multiple classes to children at once in TailwindCSS](https://stackoverflow.com/a/79426610/15167500)
* [TailwindCSS dark mode can't change <html> or add class="dark" tag on production](https://stackoverflow.com/a/79423955/15167500)

### Breakpoints range

If you don't want to give it a custom name — since that was primarily the question — in version 4 you have the option to specify a so - called "range". The starting breakpoint is the traditional one: `sm:`. The ending breakpoint (where you no longer want it to apply) is `max-md:` (meaning it won't apply at `md`).

So, if you want your class to apply only at `sm`, you can use: `sm:max-md:`.
If you want it to apply from `sm` up to `lg`, then you use: `sm:max-xl:` (where `xl` is no longer included in the range).

* [Targeting a breakpoint range](https://tailwindcss.com/docs/responsive-design#targeting-a-breakpoint-range) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    .my-element {
      background: blue;
      
      /* works in sm and in md */
      @variant sm {
        @variant max-lg {
          background: green;
        }
      }
    }
    </style>

    Click the "Full page" button
    <div class="hidden sm:max-lg:block">block only in (sm or md)</div>
    <div class="my-element sm:max-lg:hover:!bg-red-500">blue by default; green only (sm or md)</div>

<!-- end snippet -->

### Until TailwindCSS v3

Follow [Wongjn's answer](https://stackoverflow.com/a/77015513/15167500).

  [1]: https://i.sstatic.net/Ol9HeMt1.gif
