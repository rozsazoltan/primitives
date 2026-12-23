# Stack Overflow Question 70504044 — Answers

- Question ID: 70504044
- Question title: How to extend breakpoints (screens) with new?
- Question URL: https://stackoverflow.com/questions/70504044/how-to-extend-breakpoints-screens-with-new
- Question author: Rasel Ahmed Chowdhury
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79519807
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/70504044/how-to-extend-breakpoints-screens-with-new/79519807#79519807
- Question author: Rasel Ahmed Chowdhury

### Answer Markdown

## TailwindCSS v4

#### Customize breakpoints by `@theme` CSS-first directive

Starting from v4, new directives were introduced with the CSS-first configuration.

* [CSS-first configuration](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Blog

One of these the `@theme` directive, which provides extendability or override capability to the default styles through special namespaces.

 * [Customizing your theme](https://tailwindcss.com/docs/adding-custom-styles#customizing-your-theme) - TailwindCSS v4 Docs
 * [Theme](https://tailwindcss.com/docs/theme) - TailwindCSS v4 Docs
 * [Relationship to variants](https://tailwindcss.com/docs/theme#relationship-to-variants) - TailwindCSS v4 Docs
 * [Theme variable namespaces (list)](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --breakpoint-xxs: 540px; /* activate when width will be minimum 540px */
      --breakpoint-xxl: 1920px; /* activate when width will be minimum 1920px */
    }
    </style>

    <div class="w-32 h-32 bg-red-500 xxs:bg-red-100 xxl:bg-red-900">
      <!-- ... -->
    </div>

<!-- end snippet -->

#### Create new custom variant as breakpoint by `@custom-variant` CSS-first directive

Another one of them is the `@custom-variant` directive, which allows you to declare any custom variant.  With this new directive, you can actually set any arbitrary selector, allowing you to, for example, bind a screen variant to the maximum screen size. It might be important to note that existing variants can also be overridden, in which case the variant we define will always take precedence over the original.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [How to use @screen in TailwindCSS?](https://stackoverflow.com/a/79431283/15167500) - StackOverflow
* [How can I convert print: and screen: to the new CSS-first configuration?](https://stackoverflow.com/a/79432129/15167500) - StackOverflow

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant xxs (@media (min-width: 540px)); /* activated when width will be minimum 540px */
    @custom-variant xxl (@media (min-width: 1920px)); /* activate when width will be minimum 1920px */
    </style>

    <div class="w-32 h-32 bg-red-500 xxs:bg-red-100 xxl:bg-red-900">
      <!-- ... -->
    </div>

<!-- end snippet -->
