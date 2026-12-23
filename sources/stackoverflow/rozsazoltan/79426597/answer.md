# Stack Overflow Question 79426597 — Answers

- Question ID: 79426597
- Question title: How to delay only certain animations of the element in tailwind css?
- Question URL: https://stackoverflow.com/questions/79426597/how-to-delay-only-certain-animations-of-the-element-in-tailwind-css
- Question author: havaka
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79426768
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79426597/how-to-delay-only-certain-animations-of-the-element-in-tailwind-css/79426768#79426768
- Question author: havaka

### Answer Markdown

To ensure there's no delay when the element disappears, set the `delay` to `0` by default. To have a delay only when the element appears, specify the delay using the `group-hover:` variant, e.g., `delay-300`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <div class="group">
      Try Here (mouse on: 800ms delay; mouse out: 0ms delay)
      
      <p class="
        opacity-0 transition-opacity duration-300 delay-0
        group-hover:opacity-100 group-hover:delay-800
      ">
        Lorem ipsum
      </p>
    </div>

<!-- end snippet -->

Since as long as the hover event is active, the `group-hover:` variant will apply the `delay-800`, it will be effective during the appearance. However, once you move the mouse away and the hover event ends, the `group-hover:delay-800` will immediately stop, and for the disappearance, the `delay-0` will apply.
