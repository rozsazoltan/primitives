# Stack Overflow Question 79811599

- Question ID: 79811599
- Title: The `max-w-prose` utility works with the value 65ch, but it’s not documented and cannot be disabled even with `--spacing-prose: initial;`
- URL: https://stackoverflow.com/questions/79811599/the-max-w-prose-utility-works-with-the-value-65ch-but-it-s-not-documented-and
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a project where I'm trying to remove the previously used `@tailwindcss/typography` plugin.

I assumed that the `max-w-prose` utility was tied to the prose utility from that plugin, but after removing the plugin, it still remains part of the generated CSS - as I can also reproduce in the [playground](https://play.tailwindcss.com/xSc3YSavEu).

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.1.17"></script>

    <div class="w-screen max-w-prose bg-amber-400">The div won't be full screen width, but 65ch</div>

    <div class="w-screen max-w-prose! max-w-0 bg-amber-600">The important prose overrides max-w-0</div>

<!-- end snippet -->

The documentation says that `max-width` utilities are associated with the `--spacing-*` namespace. It also states that a value can be disabled using the `initial` keyword, but when [I try that](https://play.tailwindcss.com/aVRHz9ZWn3?file=css), the `max-w-prose` utility still remains active.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.1.17"></script>
    <style type="text/tailwindcss">
    @theme {
      --spacing-prose: initial;
    }
    </style>

    <div class="w-screen max-w-prose bg-amber-400">The div won't be full screen width, but 65ch</div>

    <div class="w-screen max-w-prose! max-w-0 bg-amber-600">The important prose overrides max-w-0</div>

<!-- end snippet -->

How can I disable it without overriding it using stronger CSS specificity? (I don't want to override it - I want it to be completely removed from the generated CSS.)
