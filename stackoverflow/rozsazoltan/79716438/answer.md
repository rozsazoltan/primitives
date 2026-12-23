# Stack Overflow Question 79716438 — Answers

- Question ID: 79716438
- Question title: Container Queries not working with Tailwind v4 and Next.js 15
- Question URL: https://stackoverflow.com/questions/79716438/container-queries-not-working-with-tailwind-v4-and-next-js-15
- Question author: Bexy-Lyn
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79716448
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79716438/container-queries-not-working-with-tailwind-v4-and-next-js-15/79716448#79716448
- Question author: Bexy-Lyn

### Answer Markdown

It seems that the code snippet indeed "doesn't work as expected" (_the response shows that it does work as expected - it's just that this wasn’t your intended goal_) when used within a `grid` and a `@container`. From `@md` onward, the `inline` property doesn't override the `hidden` class.

* https://play.tailwindcss.com/hg3HHYfoLz?size=1220x720

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <div class="grid grid-cols-7">
      <div class="@container">
        <span class="bg-sky-500 hidden @md:inline">Label #1</span>
        <span class="bg-orange-500 @md:hidden">Label #2</span>
      </div>
    </div>


<!-- end snippet -->

However, if I remove the `grid-cols-7` class, it unexpectedly works correctly:

* https://play.tailwindcss.com/6q2EmMentT?size=1220x720

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <div class="grid">
      <div class="@container">
        <span class="bg-sky-500 hidden @md:inline">Label #1</span>
        <span class="bg-orange-500 @md:hidden">Label #2</span>
      </div>
    </div>

<!-- end snippet -->

The reason is that when you place the `@container` inside a `grid` and then divide the grid's width into 7 parts, each `@container` only gets 1/7 of the total width, so it takes a long time to reach the `@md` breakpoint.

So it still works once the required width is reached - it's just that this isn't the behavior you expected, as you were assuming it would be calculated based on 100% of the grid's width.

* https://play.tailwindcss.com/hg3HHYfoLz?size=3380x720

That's exactly why, if you want the container query to use the full grid width - [as you mentioned in your answer](https://stackoverflow.com/a/79716444/15167500) - you need to attach the `@container` to the `grid` itself.

* https://play.tailwindcss.com/x5fC7eGHN5?size=1220x720

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <div class="@container grid grid-cols-7">
      <div class="">
        <span class="bg-sky-500 hidden @md:inline">Label #1</span>
        <span class="bg-orange-500 @md:hidden">Label #2</span>
      </div>
    </div>


<!-- end snippet -->
