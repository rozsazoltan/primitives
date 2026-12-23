# Stack Overflow Question 79556563 — Answers

- Question ID: 79556563
- Question title: Safe keyword usage with Django-summernote inhibits word wrapping even with explicit word wrapping
- Question URL: https://stackoverflow.com/questions/79556563/safe-keyword-usage-with-django-summernote-inhibits-word-wrapping-even-with-expli
- Question author: meursault
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79556723
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79556563/safe-keyword-usage-with-django-summernote-inhibits-word-wrapping-even-with-expli/79556723#79556723
- Question author: meursault

### Answer Markdown

I have separated the base CSS styling from the `@tailwindcss/typography` plugin. You can read about word and line wrapping here:
* [How to wrap words and/or texts](https://stackoverflow.com/a/79556695/15167500) - StackOverflow

### Plugin: `@tailwindcss/typography`

The `prose` class is an additional utility of this plugin. It provides more specialized styling for the children of elements with the `prose` class.

> The official Tailwind CSS Typography plugin provides a set of `prose` classes you can use to add beautiful typographic defaults to any vanilla HTML you don't control, like HTML rendered from Markdown, or pulled from a CMS.

* [TailwindCSS v3 Playground with `@tailwindcss/typography`](https://play.tailwindcss.com/uj1vGACRJA?file=config) - TailwindCSS v3
* [TailwindCSS v4 Playground with `@tailwindcss/typography`](https://play.tailwindcss.com/ERGily58O4?file=css) - TailwindCSS v4

In order for it to work properly, you need to pass valid HTML. In Django, this is how it should be done:

[`safe`](http://docs.djangoproject.com/en/stable/ref/templates/builtins/#safe)

```html
<div class="prose">
  {{ post.content | safe }}
</div>
```

[`autoescape`](http://docs.djangoproject.com/en/stable/ref/templates/builtins/#autoescape)

```html
<div class="prose">
  {% autoescape off %}
    {{ post.content }}
  {% endautoescape %}
</div>
```

* [Rendering a template variable as HTML](https://stackoverflow.com/a/4848661/15167500) - StackOverflow

**Note**: _However, if the content is formatted, or if you have custom styles that override the TailwindCSS prose styles, issues may arise. It's a good idea to test it in a separate, style-free environment. If it works there, the problem likely lies in your own styles, where one of your rules is stronger than the TailwindCSS Typography._

## Answer 2 of 2

- Answer ID: 79556695
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79556563/safe-keyword-usage-with-django-summernote-inhibits-word-wrapping-even-with-expli/79556695#79556695
- Question author: meursault

### Answer Markdown

## Proper wrapping of long words

### CSS - `overflow-wrap: break-word;`

`word-wrap` and **`overflow-wrap`** mean the same thing.

> **Note**: The property was originally a nonstandard and unprefixed Microsoft extension called `word-wrap`, and was implemented by most browsers with the same name. It has since been renamed to `overflow-wrap`, with `word-wrap` being an alias.

* [CSS: `overflow-wrap`](https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap) - MDN Docs

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    div {
      width: 150px;
      border: 2px solid #000;
    }

    .example {
      overflow-wrap: break-word;
    }

<!-- language: lang-html -->

    <div class="example">
      Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
    </div>
    <div>
      Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
    </div>

<!-- end snippet -->

### TailwindCSS v3 - `break-words`

In TailwindCSS v3, the `break-words` utility includes the `overflow-wrap: break-word;` setting.

* [Typography: Word Break](https://v3.tailwindcss.com/docs/word-break#break-words) - TailwindCSS v3

So there's no difference between writing the solution directly in the CSS style attribute and using **the `break-words`** utility.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="flex gap-2">
      <div class="break-words w-32 border-2">
        Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
      </div>
      <div class="w-32 border-2">
        Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
      </div>
    </div>

<!-- end snippet -->

### TailwindCSS v4 - `wrap-break-word`

Except if you're using v4. Up until v3, some `overflow-wrap` properties were illogically bundled with `word-break`, but in v4 they were separated; so the equivalent of `break-words` from earlier versions **is now `wrap-break-word`**.

* [Typography: overflow-wrap](https://tailwindcss.com/docs/overflow-wrap) - TailwindCSS v4 Docs
* [Typography: word-break](https://tailwindcss.com/docs/word-break) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex gap-2">
      <div class="wrap-break-word w-32 border-2">
        Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
      </div>
      <div class="w-32 border-2">
        Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
      </div>
    </div>

<!-- end snippet -->

<hr><br>

## Proper text wrapping

What about long texts? By default, CSS handles text wrapping, but if you've overridden this setting earlier, the issue you described can occur. Fortunately, we have the option to set it correctly again.

### CSS - `white-space: normal;`

By default, this setting ensures that long texts wrap onto multiple lines. However, if you've overridden it in your code, it may no longer be in effect.

* [CSS: `white-space`](https://developer.mozilla.org/en-US/docs/Web/CSS/white-space) - MDN Docs

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    div {
      width: 150px;
      border: 2px solid #000;
      white-space: preserve nowrap; /* you overrode it earlier */
    }

    .example {
      overflow-wrap: break-word;
      white-space: normal; /* but you can specifically revert it */
    }

<!-- language: lang-html -->

    <div class="example">
      Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
    </div>
    <div>
      Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
    </div>

<!-- end snippet -->

### TailwindCSS v3, v4 - `whitespace-normal`

* [Typography: white-space](https://tailwindcss.com/docs/white-space) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    @layer base {
      div {
        white-space: preserve nowrap; /* you overrode it earlier */
      }
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex gap-2">
      <div class="whitespace-normal wrap-break-word w-32 border-2">
        Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
      </div>
      <div class="w-32 border-2">
        Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
      </div>
    </div>

<!-- end snippet -->

**Note**: _Starting from v4, it's important to use layers. If you place your custom default styling outside of a layer, it will have higher specificity than any TailwindCSS styling placed inside a layer, meaning TailwindCSS won't be able to override unlayered settings._

* [CSS: Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Specificity) - MDN Docs
* [CSS: What's layer will be stronger?](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer#description) - MDN Docs
* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/q/79441698/15167500) - StackOverflow

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    /* unlayered styling is too strong */
    /* the whitespace-normal class will be too weak, so it won't take effect */
    div {
      white-space: preserve nowrap; /* you overrode it earlier */
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex flex-col gap-2">
      <div class="whitespace-normal wrap-break-word w-32 border-2">
        Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
      </div>
      <div class="w-32 border-2">
        Most words are short & don't need to break. But <strong>Antidisestablishmentarianism</strong> is long. The width is set to min-content, with a max-width of 11em.
      </div>
    </div>

<!-- end snippet -->
