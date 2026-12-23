# Stack Overflow Question 79426266 — Answers

- Question ID: 79426266
- Question title: Using inherit as value in Tailwind v4 doesn't work
- Question URL: https://stackoverflow.com/questions/79426266/using-inherit-as-value-in-tailwind-v4-doesnt-work
- Question author: Chrillewoodz
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79426358
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79426266/using-inherit-as-value-in-tailwind-v4-doesnt-work/79426358#79426358
- Question author: Chrillewoodz

### Answer Markdown

Actually, if you take a look at the generated CSS, it perfectly creates what you asked for. The issue is that even when you replicate this with native CSS, it still doesn't work:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root {
      --radius-inherit: inherit;
    }

    .rounded-inherit {
      border-radius: var(--radius-inherit);
    }

    .first {
      margin: 5rem; 
      border-radius: 1.5rem; 
      background-color: #3B82F6; 
      width: 100px;
      height: 100px;
    }

    .second {
      background-color: #DC2626; 
    }

<!-- language: lang-html -->

    <div class="first">
      <div class="rounded-inherit second">inherit</div>
    </div>

<!-- end snippet -->

And if we omit the variable from the formula, it works:

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .rounded-inherit {
      border-radius: inherit;
    }

    .first {
      margin: 5rem; 
      border-radius: 1.5rem; 
      background-color: #3B82F6; 
      width: 100px;
      height: 100px;
    }

    .second {
      background-color: #DC2626; 
    }

<!-- language: lang-html -->

    <div class="first">
      <div class="rounded-inherit second">inherit</div>
    </div>

<!-- end snippet -->

So instead of using a variable, I would manually declare the class in TailwindCSS:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .rounded-inherit {
      border-radius: inherit;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <div class="w-[100px] h-[100px] bg-blue-500 rounded-3xl m-20">
      <div class="rounded-inherit bg-red-600">inherit</div>
    </div>

<!-- end snippet -->

Is this a mistake? Yes, at least it's a shortcoming. I checked the `bg-inherit` class, and there, Tailwind declares the class perfectly without a `var()` variable, see here:

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .rounded-inherit {
      border-radius: inherit;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <div class="w-[100px] h-[100px] bg-blue-500 rounded-3xl m-20">
      <div class="rounded-inherit bg-inherit border-2">inherit</div>
    </div>

<!-- end snippet -->

```
/* generated */
.bg-inherit {
  background-color: inherit; /* without var() */
}
```

However, `bg-inherit` is a class created by default. I assume that all variables declared in `@theme` will appear in `var()`, so `inherit` cannot work anywhere, as it needs to be directly tied to the class, not from a separate variable. Perhaps you could create a development request to include `rounded-inherit` in Tailwind, similar to `bg-inherit`.

* [`bg-inherit`](https://tailwindcss.com/docs/background-color)

And since inherit cannot be passed with a variable in CSS - as it is meant to express inheritance directly – I think it's also a mistake that Tailwind doesn't warn when declaring a variable in `@theme`.
