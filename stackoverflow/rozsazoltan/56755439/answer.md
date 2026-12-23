# Stack Overflow Question 56755439 — Answers

- Question ID: 56755439
- Question title: Modifying hover in TailwindCSS
- Question URL: https://stackoverflow.com/questions/56755439/modifying-hover-in-tailwindcss
- Question author: Kelvin Zhao
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79487126
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/56755439/modifying-hover-in-tailwindcss/79487126#79487126
- Question author: Kelvin Zhao

### Answer Markdown

**TLDR**: The actual answer to the question is under the "Overriding the original hover variant" section. In the first paragraph, I only explain the basic information needed for understanding it.

### TailwindCSS v4 CSS-first configuration

By using `@custom-variant`, you can create an infinite number of custom variants of your choice. This way, you can create a variant similar to `hover:` that only works when you want it to.

* [`@custom-variant` directive](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-variants) - TailwindCSS v4 Docs

To determine whether a device supports the hover event, we can use a media query like this:

* `hover: hover` will ensure we're using a device that supports hovering
    * [CSS at-rule: `@media: hover` media feature](https://caniuse.com/mdn-css_at-rules_media_hover) - Browser Support
* `pointer: fine` will ensure we're using an accurate pointer device, like a mouse
    * [CSS at-rule: `@media: pointer` media feature](https://caniuse.com/mdn-css_at-rules_media_pointer) - Browser Support

**Note:** _The conditions of the variants mentioned in my answer can be modified, and the `hover: hover` I used can also be complemented with a `pointer: fine` check._

### Overriding the original `hover` variant

Yes, with the `@custom-variant` directive, we can also override the behavior of default directives.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant hover {
      /* If the browser supports the hover event, apply the specified classes on the :hover event */
      @media (hover: hover) {
        &:hover {
          @slot;
        }
      }
      
      /* If hover is not supported, apply the styling immediately */
      /*
        NOTE: This can be omitted if you don't want the hover to apply on mobile.
              If you add this, the hover design will be displayed by default on mobile.
              If use this, considering the example, the text will be underlined by default on a touchscreen.
      */
      @media not all and (hover: hover) {
        & {
          @slot;
        }
      }
    }
    </style>

    <div class="p-2 space-y-3">
      <p>
        <strong class="text-blue-500 hover:underline">example</strong>
      </p>
    </div>

<!-- end snippet -->

**Note:** _The `@slot` marks the place for the listed class. For example, in the case of `hover:text-blue-500`, `@slot` would be replaced with `@apply text-blue-500;`_

### Implementing useful variants

I'll bring a few [more examples from rChaoz on GitHub](https://github.com/tailwindlabs/tailwindcss/discussions/1739?sort=top#discussioncomment-9914554), which follow the principles described above.

> * `has-hover:` / `no-hover:` - simply checks for hover support
> * the standard `hover:` is [disabled on mobile by default on v4](https://tailwindcss.com/docs/upgrade-guide#hover-styles-on-mobile). This rule is applied on hover on desktop, but is always hidden on mobile.
> * `mobile-hover` - replicates the old v3 behaviour, applying the rule on hover on both desktop and mobile (on touch), this can be used for example for button hover animations. Do not use this when the rule applying is crucial, e.g. displaying an element, as it's not guaranteed to trigger on mobile.
> * `hover-always:` - applies the rule on hover on PC, and always on mobile, this rule can also be used with `group-` / `peer-`. For example, can be used for buttons that show on hover.
> 
> **Note:** _By PC I mean device supporting hover, and by mobile I mean device not supporting hover, for simplicity._

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant has-hover (@media (hover: hover));
    @custom-variant no-hover (@media not all and (hover: hover));
    @custom-variant hover-always {
      @media (hover: hover) {
        &:hover {
          @slot;
        }
      }
      @media not all and (hover: hover) {
        & {
          @slot;
        }
      }
    }
    @custom-variant mobile-hover (&:hover);
    </style>

    <div class="p-2 space-y-3">
      <p>
        <!--
          Continuing from the previous example, the original hover is not overridden,
          but we can override it anytime using has-hover together.
        -->
        <strong class="text-blue-500 has-hover:hover:underline">has-hover:hover example (disabled hovered on touchscreen)</strong>
      </p>
      <p>
        <!--
          If we want to override it so that the hover design applies on mobile,
          can do it anytime using hover-always.
        -->
        <strong class="text-blue-500 hover-always:underline">hover-always example (hovered by default on touchscreen)</strong>
      </p>
      
      <p>
        Has hover:
        <strong class="has-hover:inline hidden">true</strong>
        <strong class="has-hover:hidden">false</strong>
      </p>

      <p>
        No hover:
        <strong class="no-hover:inline hidden">true</strong>
        <strong class="no-hover:hidden">false</strong>
      </p>
      
      <span class="inline-block p-2 rounded bg-sky-300 hover:bg-sky-800 hover:text-white">Regular hover</span>

      <span class="inline-block p-2 rounded bg-sky-300 hover-always:bg-sky-800 hover-always:text-white">Hover always</span>

      <div class="border p-2 space-y-1 group">
        Group states <br>
        <span class="inline-block p-2 rounded bg-sky-300 group-hover:bg-sky-800 group-hover:text-white">Regular hover</span>
        <span class="inline-block p-2 rounded bg-sky-300 group-hover-always:bg-sky-800 group-hover-always:text-white">Hover always</span>
      </div>

      <div class="border p-2 space-y-1">
        Peer states <br>
        <span class="inline-block p-2 rounded bg-amber-200 peer">I'm the peer</span>
        <span class="inline-block p-2 rounded bg-sky-300 peer-hover:bg-sky-800 peer-hover:text-white">Regular hover</span>
        <span class="inline-block p-2 rounded bg-sky-300 peer-hover-always:bg-sky-800 peer-hover-always:text-white">Hover always</span>
      </div>

      <p>The hover state of this can be activated on mobile by tapping:</p>
      <span class="inline-block p-2 rounded bg-sky-300 mobile-hover:bg-sky-800 mobile-hover:text-white">Mobile hover</span>
    </div>

    <!-- Source: https://play.tailwindcss.com/x7OLC2FcLY -->

<!-- end snippet -->
