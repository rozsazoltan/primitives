# Stack Overflow Question 61531007 — Answers

- Question ID: 61531007
- Question title: Tailwind background-opacity
- Question URL: https://stackoverflow.com/questions/61531007/tailwind-background-opacity
- Question author: Martyn Ball
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79553316
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/61531007/tailwind-background-opacity/79553316#79553316
- Question author: Martyn Ball

### Answer Markdown

### TailwindCSS v4 & v3

I believe it is more than sufficient to set a transparent background color using TailwindCSS with the alpha value, such as `bg-red-500/50`. The `opacity-{number}` classes are not the best choice for this task, as they make not only the background but the entire content of the div transparent.

* [Colors: Adjusting opacity](https://tailwindcss.com/docs/colors#adjusting-opacity) - TailwindCSS v4 Docs

You can adjust the opacity of a color using syntax like `bg-black/75`, where `75` sets the alpha channel of the color to `75%`:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="m-2 flex gap-2 [&>*]:size-8">
      <div class="bg-sky-500/10"></div>
      <div class="bg-sky-500/20"></div>
      <div class="bg-sky-500/30"></div>
      <div class="bg-sky-500/40"></div>
      <div class="bg-sky-500/50"></div>
      <div class="bg-sky-500/60"></div>
      <div class="bg-sky-500/70"></div>
      <div class="bg-sky-500/80"></div>
      <div class="bg-sky-500/90"></div>
      <div class="bg-sky-500/100"></div>
    </div>

<!-- end snippet -->

This syntax also supports arbitrary values and the CSS variable shorthand:

* [Colors: Using arbitrary values](https://tailwindcss.com/docs/adding-custom-styles#using-arbitrary-values) - TailwindCSS v4 Docs
* [Arbitrary values: Resolving ambiguities](https://tailwindcss.com/docs/adding-custom-styles#resolving-ambiguities) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root {
      --my-alpha-value: 51%;
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="m-2 flex gap-2 [&>*]:size-8">
      <div class="bg-pink-500/[71.37%]"></div>
      
      <!-- Only avaliable from v4.0.0 -->
      <!-- https://tailwindcss.com/docs/adding-custom-styles#using-arbitrary-values -->
      <!-- https://tailwindcss.com/docs/adding-custom-styles#resolving-ambiguities -->
      <div class="bg-cyan-400/(--my-alpha-value)"></div>
      
      <!-- until v3, you could only reference the previous variable as an arbitrary value by writing var(), which was a bit lengthy --> 
      <!-- bg-(--variable-name) and bg-name/(--variable-name) alias until v3 -->
      <div class="bg-cyan-400/[var(--my-alpha-value)]"></div>
    </div>

<!-- end snippet -->

### Directly answer for a question

```css
.custom {
  @apply bg-black/50;
}
```
