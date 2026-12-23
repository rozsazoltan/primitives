# Stack Overflow Question 79706823 — Answers

- Question ID: 79706823
- Question title: Is using shadow-[...] the right way to create a custom box-shadow with spread in Tailwind?
- Question URL: https://stackoverflow.com/questions/79706823/is-using-shadow-the-right-way-to-create-a-custom-box-shadow-with-spread-in
- Question author: idknojust
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79707419
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79706823/is-using-shadow-the-right-way-to-create-a-custom-box-shadow-with-spread-in/79707419#79707419
- Question author: idknojust

### Answer Markdown

In v4, you have the option to create custom shadows using the `--shadow-*` namespace with a unique name. For example, the shadow mentioned in your example can be given the name `custom` using the following code:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --shadow-custom: 0 1px 8px 8px rgba(0, 0, 0, 0.05);
    }
    </style>

    <div class="m-8 flex gap-8">
      <div class="size-32 shadow-custom">...</div>
      <div class="size-32 shadow-custom shadow-sky-500/30">...</div>
    </div>

<!-- end snippet -->

* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs
* [**Customizing shadows**](https://tailwindcss.com/docs/box-shadow#customizing-shadows) - TailwindCSS v4 Docs
* [Customizing shadow colors](https://tailwindcss.com/docs/box-shadow#customizing-shadow-colors) - TailwindCSS v4 Docs

By the way, to answer the question - what you did is correct. Assigning a custom name is recommended when it's not a unique case, but rather a type of shadow frequently used in your project. This way, it's easy to recognize and easy to modify later on.
