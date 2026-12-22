# Stack Overflow Question 72499293 — Answers

- Question ID: 72499293
- Question title: Passing dynamic arbitrary values not working via JavaScript variables
- Question URL: https://stackoverflow.com/questions/72499293/passing-dynamic-arbitrary-values-not-working-via-javascript-variables
- Question author: Ezra Butler
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79798598
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/72499293/passing-dynamic-arbitrary-values-not-working-via-javascript-variables/79798598#79798598
- Question author: Ezra Butler

### Answer Markdown

In a more general question, I previously posted several proposed solutions:
* [How do you reference dynamic classes/utilities using a JS variable and pass them through in the class attribute inline in HTML?](https://stackoverflow.com/q/79769249/15167500)

Specifically for Vue, it can also be said that you shouldn't dynamically construct TailwindCSS utility names, because TailwindCSS doesn't evaluate these at runtime; it tries to collect the class names you want to use from the source files. Clearly, if these names contain JS variables, can't know their values when parsing the source file.

Instead, always rely on a CSS variable:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const { createApp, ref, onMounted } = Vue;

    createApp({
      setup() {
        const hue = ref();

        const setRandomHue = () => {
          hue.value = Math.floor(Math.random() * 361);
        };

        onMounted(() => {
          setRandomHue();
        });

        return { hue, setRandomHue };
      },
    }).mount("#app");

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div id="app">
      <div class="flex items-start gap-4">
        <button @click="setRandomHue" class="cursor-pointer px-4 py-2 bg-amber-600 text-white rounded">
          Random Hue
        </button>
        <img
          src="https://picsum.photos/300/300"
          class="size-48 rounded hue-rotate-(--hue)"
          :style="`--hue: ${hue}deg`"
        >
      </div>
    </div>

<!-- end snippet -->

Beyond that, [there are multiple solutions](https://stackoverflow.com/q/79769249/15167500) - you just need to decide which one is most suitable for your project and your problem.
