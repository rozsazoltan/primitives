# Stack Overflow Question 75705683 — Answers

- Question ID: 75705683
- Question title: Defining breakpoints for a desktop-first approach using maximum values instead of minimum values
- Question URL: https://stackoverflow.com/questions/75705683/defining-breakpoints-for-a-desktop-first-approach-using-maximum-values-instead-o
- Question author: Lawrence Le
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79519783
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75705683/defining-breakpoints-for-a-desktop-first-approach-using-maximum-values-instead-o/79519783#79519783
- Question author: Lawrence Le

### Answer Markdown

## Breakpoints by maximum width? Sure?

#### Why?

Basically, breakpoints should always be defined from the minimum value. The simple reason for this is the mobile-first approach. It's easier to write class names from the smallest screen size to the largest, and it's easier to introduce new widths, since the size of the largest screen is unknown, while the smallest one is known: 0 (typically around 200-300px).

* [Responsive design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design) - MDN Docs
* [Mobile First](https://developer.mozilla.org/en-US/docs/Glossary/Mobile_First) - MDN Docs

#### Just interesting 

Nevertheless, if you truly want to create custom breakpoints, TailwindCSS v4 offers you all the possibilities through the `@custom-variant`. See below.

#### Recommended

If you want your styling to be applied only up to a specific breakpoint:
* for example, from `md` to `xl`: `md:max-xl:bg-black`
* or from the `default` to `xl`: `max-xl:bg-black`

You can use the breakpoints with the max variant added. It's important to note that these are only available if you declare your breakpoints according to the TailwindCSS Theme, so I recommend using the `@theme` directive breakpoint namespace and creating default breakpoints that you can later use as `max-{name}` for the goal you mentioned.

* [Targeting a breakpoint range (`max-{breakpoint}:{class}`)](https://tailwindcss.com/docs/responsive-design#targeting-a-breakpoint-range) - TailwindCSS v4 Docs

## TailwindCSS v4

#### Customize breakpoints by `@theme` CSS-first directive (recommended)

Starting from v4, new directives were introduced with the CSS-first configuration.

* [CSS-first configuration](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Blog

One of these the `@theme` directive, which provides extendability or override capability to the default styles through special namespaces.

 * [Customizing your theme](https://tailwindcss.com/docs/adding-custom-styles#customizing-your-theme) - TailwindCSS v4 Docs
 * [Theme](https://tailwindcss.com/docs/theme) - TailwindCSS v4 Docs
 * [Relationship to variants](https://tailwindcss.com/docs/theme#relationship-to-variants) - TailwindCSS v4 Docs
 * [Theme variable namespaces (list)](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs
* [Targeting a breakpoint range (`max-{breakpoint}:{class}`)](https://tailwindcss.com/docs/responsive-design#targeting-a-breakpoint-range) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --breakpoint-3xl: 1000px; /* activate when width will be minimum 1000px */
    }
    </style>

    By default, it is red, and then it will become black from 3xl onwards.
    <div class="w-32 h-32 bg-red-500 3xl:bg-black">
      <!-- ... -->
    </div>

    Until 3xl, it will remain black, and then the default red color will take effect.
    <div class="w-32 h-32 bg-red-500 max-3xl:bg-black">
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
    @custom-variant 3xl (@media (min-width: 1000px) and (max-width: 2000px)); /* activated between 1000px and 2000px */
    </style>

    <div class="w-32 h-32 bg-red-500 3xl:bg-black">
      <!-- ... -->
    </div>

<!-- end snippet -->
