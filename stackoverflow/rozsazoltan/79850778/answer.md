# Stack Overflow Question 79850778 — Answers

- Question ID: 79850778
- Question title: Tailwind height from array not working in Next.js
- Question URL: https://stackoverflow.com/questions/79850778/tailwind-height-from-array-not-working-in-next-js
- Question author: Sak G
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79851120
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79850778/tailwind-height-from-array-not-working-in-next-js/79851120#79851120
- Question author: Sak G

### Answer Markdown

If the values are not fixed but completely random, then a CSS variable is the only correct approach.

If you have static values, such as `100vh` and `200vh`, an enum-like enumeration can also be an option, as discussed in the [Tailwind CSS documentation](https://tailwindcss.com/docs/detecting-classes-in-source-files#dynamic-class-names); using data attributes can also work well, allowing you to define conditional variants where individual classes become active only when the correct data-attribute name=value pair is present.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="my-4 bg-amber-500 data-[theme=green]:bg-emerald-500 h-16 data-[height=large]:h-32">
      Hello World #1
    </div>

    <div
      class="my-4 bg-amber-500 data-[theme=green]:bg-emerald-500 h-16 data-[height=large]:h-32"
      data-theme="green"
      data-height="large"
    >
      Hello World #2
    </div>


<!-- end snippet -->

In both the enum and data-attribute approaches, you assign a name to a value, and you activate the appropriate class based on that name. In the enum approach, only the relevant classes are added to the element, whereas with data attributes all classes are always present, but due to specific CSS selectors they only take effect when the given attribute–value pair is present.

Additional approaches for aligning JavaScript dynamism with Tailwind CSS's static nature:
* [How do you reference dynamic classes/utilities using a JS variable and pass them through in the class attribute inline in HTML?](https://stackoverflow.com/q/79769249/15167500)

**Note**: _It intentionally does not use `100vh` and `200vh` values, but of course it works with those as well; the example is simply smaller and more visually clear this way._
