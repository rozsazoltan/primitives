# Stack Overflow Question 79724498 — Answers

- Question ID: 79724498
- Question title: Hover ring is blocked by image in container
- Question URL: https://stackoverflow.com/questions/79724498/hover-ring-is-blocked-by-image-in-container
- Question author: BFP
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79725025
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79724498/hover-ring-is-blocked-by-image-in-container/79725025#79725025
- Question author: BFP

### Answer Markdown

### Border

The ring is actually a shadow. So if you stretch the image to 100%, it will cover the shadow. Couldn't you just use a border instead?

```none
border-4 border-orange-500
```

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="h-[175px] w-full bg-white flex items-center cursor-pointer border-4 border-orange-500">
      <div
        class="w-3/4 h-full flex flex-col justify-center items-center"
      >
        Type
      </div>
      <div class='w-1/4 h-full'>
        <img
          class="h-full object-cover object-bottom"
          src="https://fastly.picsum.photos/id/233/500/300.jpg?hmac=SsuqTqFQrkMhgY1XhIgAEC4v4R2CqhaFG3SGbgs76W0"
          alt="image"
        />
      </div>
    </div>

<!-- end snippet -->

Using this on hover causes shrinking

```none
hover:border-4 hover:border-orange-500
```

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="h-[175px] w-full bg-white flex items-center cursor-pointer hover:border-4 hover:border-orange-500">
      <div
        class="w-3/4 h-full flex flex-col justify-center items-center"
      >
        Type
      </div>
      <div class='w-1/4 h-full'>
        <img
          class="h-full object-cover object-bottom"
          src="https://fastly.picsum.photos/id/233/500/300.jpg?hmac=SsuqTqFQrkMhgY1XhIgAEC4v4R2CqhaFG3SGbgs76W0"
          alt="image"
        />
      </div>
    </div>

<!-- end snippet -->

so it might be better to give the div a border by default and only change the border color on hover.

```none
border-4 border-transparent hover:border-orange-500
```

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="h-[175px] w-full bg-white flex items-center cursor-pointer border-4 border-transparent hover:border-orange-500">
      <div
        class="w-3/4 h-full flex flex-col justify-center items-center"
      >
        Type
      </div>
      <div class='w-1/4 h-full'>
        <img
          class="h-full object-cover object-bottom"
          src="https://fastly.picsum.photos/id/233/500/300.jpg?hmac=SsuqTqFQrkMhgY1XhIgAEC4v4R2CqhaFG3SGbgs76W0"
          alt="image"
        />
      </div>
    </div>

<!-- end snippet -->

### Ring

If we still want to use the ring, we can move it further away from the div using ring-offset.

Alternatively, you need to set the image height to a specific value smaller than 100%.

```none
hover:ring-4 hover:ring-inset hover:ring-orange-500  // container
h-[calc(100%-var(--spacing)*2)] mr-(--spacing)       // img-parent
```

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="h-[175px] w-full bg-white flex items-center cursor-pointer hover:ring-4 hover:ring-inset hover:ring-orange-500">
      <div
        class="w-3/4 h-full flex flex-col justify-center items-center"
      >
        Type
      </div>
      <div class='w-1/4 h-[calc(100%-var(--spacing)*2)] mr-(--spacing)'>
        <img
          class="h-full object-cover object-bottom"
          src="https://fastly.picsum.photos/id/233/500/300.jpg?hmac=SsuqTqFQrkMhgY1XhIgAEC4v4R2CqhaFG3SGbgs76W0"
          alt="image"
        />
      </div>
    </div>

<!-- end snippet -->
