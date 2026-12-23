# Stack Overflow Question 71296535 — Answers

- Question ID: 71296535
- Question title: How to remove the increment/decrement buttons on number inputs using Tailwind CSS
- Question URL: https://stackoverflow.com/questions/71296535/how-to-remove-the-increment-decrement-buttons-on-number-inputs-using-tailwind-cs
- Question author: Tyron
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79732287
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71296535/how-to-remove-the-increment-decrement-buttons-on-number-inputs-using-tailwind-cs/79732287#79732287
- Question author: Tyron

### Answer Markdown

### Updated

Instead of the whole inconsistent solution, simply don't use `type="number"`. Use `inputmode="numeric"` instead.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <input type="text" inputmode="numeric" class="border-2" />

<!-- end snippet -->

All credit goes to [youjin for explaining the solution](https://stackoverflow.com/a/62179845/15167500).

* [`inputmode` global attribute available since December 2021](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode) - MDN Docs
* [`inputmode` global attribute browser support](https://caniuse.com/input-inputmode)

Since TailwindCSS v4 typically aligns with the 2023 baseline, this type of number field declaration - by default omitting the spin buttons - is already consistently and uniformly available in all browsers supported by v4.

### Original

As mentioned in the other answers, you have the option to override the appearance by default in the base layer.

However, due to TailwindCSS v4's required [minimum browser support](https://tailwindcss.com/docs/compatibility#browser-support), it is now possible to use the standardized [`appearance`](https://developer.mozilla.org/en-US/docs/Web/CSS/appearance) property instead of `-webkit-appearance` and `-moz-appearance`.

> Before standardization, the prefixed `-moz-appearance` and `-webkit-appearance` properties allowed elements to be shown as widgets such as buttons or checkboxes. The following non-standard values may be encountered in legacy style sheets, most commonly as values of shadow DOM component [prefixed pseudo-elements](https://developer.mozilla.org/en-US/docs/Web/CSS/WebKit_Extensions#pseudo-elements).

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @layer base {
      /* WARNING: only works for Firefox (Mozilla) - read below why */
      input[type=number] {
        appearance: textfield;
      }
    }
    </style>

    <input type="number" class="border-2" />

<!-- end snippet -->

**Note**: _However, the above example only works properly in Firefox (Mozilla), because in Chromium-based browsers the arrows, called spin-buttons, have a separate pseudo-element that must be targeted directly to hide the arrows._

* [`::-webkit-inner-spin-button` CSS pseudo-element](https://developer.mozilla.org/en-US/docs/Web/CSS/::-webkit-inner-spin-button) - for Chrome, Edge, Opera, Safari
* [`::-webkit-outer-spin-button` CSS pseudo-element](https://developer.mozilla.org/en-US/docs/Web/CSS/::-webkit-outer-outer-button) - for Chrome, Edge, Opera, Safari

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @layer base {
      input[type=number] {
        /* hide spin-buttons in Firefox */
        appearance: textfield;
        
        /* hide spin-buttons in Chromium-based browsers */
        &::-webkit-inner-spin-button,
        &::-webkit-outer-spin-button {
          appearance: none;
        }
      }
    }
    </style>

    <input type="number" class="border-2" />

<!-- end snippet -->

**Note**: _In my example, I used nested CSS, which is now always available thanks to TailwindCSS v4's required [minimum browser support](https://tailwindcss.com/docs/compatibility#browser-support)._

If you don't want to apply the setting automatically, you can create a custom utility in TailwindCSS v4's CSS-first configuration using `@utility` for `spin-button`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility hide-spin-button {
      /* hide spin-buttons in Firefox */
      appearance: textfield;

      /* hide spin-buttons in Chromium-based browsers */
      &::-webkit-inner-spin-button,
      &::-webkit-outer-spin-button {
        appearance: none;
      }
    }
    </style>

    <input type="number" class="border-2" />
    <input type="number" class="hide-spin-button border-2" />

<!-- end snippet -->

Just an extra: In Chromium-based browsers, spin buttons can therefore be styled using custom variants:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* only working in Chromium-based browsers */
    @custom-variant spin-button (&::-webkit-inner-spin-button, &::-webkit-outer-spin-button);

    @utility spin-button--hide {
      /* hide spin-buttons in Firefox */
      appearance: textfield;

      /* hide spin-buttons in Chromium-based browsers */
      @variant spin-button {
        appearance: none;
      }
    }
    </style>

    <!-- spin-button: variant only works in Chromium based browsers -->
    <input type="number" class="border-2 spin-button:opacity-100 spin-button:cursor-pointer" />
    <input type="number" class="border-2 spin-button:opacity-50 spin-button:scale-70" />

    <!-- spin-button--hide utility works in every browsers -->
    <input type="number" class="border-2 spin-button--hide" />

<!-- end snippet -->
