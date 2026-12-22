# Stack Overflow Question 79268378 — Answers

- Question ID: 79268378
- Question title: Attribute Content property doesn't work properly in Tailwind
- Question URL: https://stackoverflow.com/questions/79268378/attribute-content-property-doesnt-work-properly-in-tailwind
- Question author: Mostafa Hosseini
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79274540
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79268378/attribute-content-property-doesnt-work-properly-in-tailwind/79274540#79274540
- Question author: Mostafa Hosseini

### Answer Markdown

With the [`attr()`](https://developer.mozilla.org/en-US/docs/Web/CSS/attr) method, you can only reference an HTML attribute directly on the current element. Therefore, the value of the `myText` variable needs to be assigned to a `myAttr` attribute, which you can then reference as `attr(myAttr)`.

* [Referencing an attribute value](https://tailwindcss.com/docs/content#referencing-an-attribute-value) - TailwindCSS Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div myAttr="This is example" class='after:content-[attr(myAttr)]'>
      Before
    </div>

<!-- end snippet -->
