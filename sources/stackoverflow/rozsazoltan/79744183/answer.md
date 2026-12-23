# Stack Overflow Question 79744183 — Answers

- Question ID: 79744183
- Question title: Applying a CSS selector to detect the last theme declaration - disable dark theme in specified element
- Question URL: https://stackoverflow.com/questions/79744183/applying-a-css-selector-to-detect-the-last-theme-declaration-disable-dark-them
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79744184
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79744183/applying-a-css-selector-to-detect-the-last-theme-declaration-disable-dark-them/79744184#79744184
- Question author: rozsazoltan

### Answer Markdown

### Review #1

```css
@custom-variant dark (&:where(.dark, .dark *):not(.dark .light, .dark .light *));
```

Yes, your first example doesn't meet your expectations because the first `.light` permanently disables `.dark` for all its children, and it cannot be reactivated later.

### Review #2

```css
@custom-variant dark {
  /* default dark */
  &:where(.dark, .dark *):not(.dark .light, .dark .light *) {
    @slot;
  }
  /* dark apply inside light */
  &:where(.dark .light .dark, .dark .light .dark *) {
    @slot;
  }
};
```

In your second example, you handled the first case manually, but it's not dynamic and doesn't work infinitely, unless you manually create selectors up to a certain level. Unfortunately, this example only handles the first `.light` and its children. It does not handle a second one afterward. That said, it could still be sufficient for many use cases, since using `.dark .light .dark .light` consecutively is not very common. At that point, I think it would be considered a design flaw.

### Solution

The main issue lies in selecting the children. If acceptable as a solution, it is possible to filter out elements with the `.light` class. However, this requires that every element where you don’t want `.dark` to apply must have the `.light` class. I believe this is the **most consistent way** to achieve the goal:

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/dAr1Hv6VkC?file=css)

```css
@custom-variant dark (&:where(.dark, .dark *:not(.light)));
```

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *:not(.light)));
    </style>

    <div class="dark text-red-500 dark:text-green-500">
      DARK
      <p class="text-red-500 dark:text-green-500">
        DARK

        <div class="light dark:text-red-600 text-green-600">
          > LIGHT
          <p class="light dark:text-red-600 text-green-600">
            > LIGHT

            <div class="text-red-500 dark:text-green-500">
              >> DARK
              <p class="text-red-500 dark:text-green-500">
                >> DARK

                <div class="light dark:text-red-600 text-green-600">
                  >>> LIGHT
                  <p class="light dark:text-red-600 text-green-600">
                    >>> LIGHT

                    <div class="text-red-500 dark:text-green-500">
                      >>>> DARK
                      <p class="text-red-500 dark:text-green-500">
                        >>>> DARK

                        <div class="light dark:text-red-600 text-green-600">
                          >>>>> LIGHT
                          <p class="light dark:text-red-600 text-green-600">
                            >>>>> LIGHT
                            
                            <div class="text-red-500 dark:text-green-500">
                              >>>>>> DARK
                            </div>
                          </p>
                        </div>
                      </p>
                    </div>
                  </p>
                </div>
              </p>
            </div>
          </p>
        </div>
      </p>
    </div>

<!-- end snippet -->
