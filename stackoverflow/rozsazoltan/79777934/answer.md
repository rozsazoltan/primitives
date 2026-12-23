# Stack Overflow Question 79777934 — Answers

- Question ID: 79777934
- Question title: "`@source` paths must be quoted" is the error message I get when I try to use `@source inline` safelist
- Question URL: https://stackoverflow.com/questions/79777934/source-paths-must-be-quoted-is-the-error-message-i-get-when-i-try-to-use
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79777935
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79777934/source-paths-must-be-quoted-is-the-error-message-i-get-when-i-try-to-use/79777935#79777935
- Question author: rozsazoltan

### Answer Markdown

The syntax you want to use was only introduced in v4.1, so earlier versions don't include it.
 * [How is it possible to specify a safelist in TailwindCSS v4? Is it possible to list patterns and variants instead of full class names?](https://stackoverflow.com/a/79406229/15167500)

> ### From TailwindCSS v4.1.0 onwards
> 
> With this feature, now have the ability to include critically important classes in the compiled CSS using a syntax similar to the `safelist` property from v3.
> 
> * [`tailwindlabs/tailwindcss` PR #17147:<br>\_Add `@source inline(…)`<br>\_and `@source not inline(…)`](https://github.com/tailwindlabs/tailwindcss/pull/17147) - GitHub
> * [Safelisting specific utilities by `@source inline()`](https://tailwindcss.com/docs/detecting-classes-in-source-files#safelisting-specific-utilities) - TailwindCSS **v4** Docs
> * [Extra description from #15291: Safelist in TailwindCSS v4](https://github.com/tailwindlabs/tailwindcss/discussions/15291#discussioncomment-12875846) - GitHub

```none
# Force update to TailwindCSS v4.1 with CLI plugin
npm install tailwindcss@^4.1 @tailwindcss/cli@^4.1

# Force update to TailwindCSS v4.1 with PostCSS plugin
npm install tailwindcss@^4.1 @tailwindcss/postcss@^4.1

# Force update to TailwindCSS v4.1 with Vite plugin
npm install tailwindcss@^4.1 @tailwindcss/vite@^4.1
```

Reproduction in Play CDN:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <!-- At least v4.1 is required! -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.1"></script>
    <style type="text/tailwindcss">
    @source inline("{hover:,}bg-red-{50,{100..900..100},950}");
    </style>

    <div class="text-3xl bg-red-100 hover:bg-red-900">
      Hello World
    </div>

<!-- end snippet -->
