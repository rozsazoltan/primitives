# Stack Overflow Question 79310629 — Answers

- Question ID: 79310629
- Question title: Recreating CSS "not" using Tailwind
- Question URL: https://stackoverflow.com/questions/79310629/recreating-css-not-using-tailwind
- Question author: Joshua Bunzel
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79530426
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79310629/recreating-css-not-using-tailwind/79530426#79530426
- Question author: Joshua Bunzel

### Answer Markdown

[Wongjn's answer](https://stackoverflow.com/a/79311380/15167500) is perfect. With the `@custom-variant` directive introduced in TailwindCSS v4 in a CSS-first configuration, you can write the "plugin" like this:

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    div { max-width: 300px; max-height: 200px; background: red; padding: 40px; }
    div div { background: purple }
    div div div { background: pink }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant foo (&:not(:has(div:hover)):hover);
    @custom-variant bar (& div:not(:has(div:hover)):hover);
    @custom-variant baz (&:not(:has(div:hover)));
    </style>

    <div class="foo:outline foo:outline-[5px] foo:outline-black">
      <div class="foo:outline foo:outline-[5px] foo:outline-black">
        <div class="foo:outline foo:outline-[5px] foo:outline-black"></div>  
      </div>
    </div>

    <section class="bar:outline bar:outline-[5px] bar:outline-black">
      <div>
        <div>
          <div></div>
        </div>
      </div>
    </section>

    <div class="hover:baz:outline hover:baz:outline-[5px] hover:baz:outline-black">
      <div class="hover:baz:outline hover:baz:outline-[5px] hover:baz:outline-black">
        <div class="hover:baz:outline hover:baz:outline-[5px] hover:baz:outline-black"></div>
      </div>
    </div>

<!-- end snippet -->
