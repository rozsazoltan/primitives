# Stack Overflow Question 76934418 — Answers

- Question ID: 76934418
- Question title: Tailwind Using bigger percentage of width on smaller screen doesn't work
- Question URL: https://stackoverflow.com/questions/76934418/tailwind-using-bigger-percentage-of-width-on-smaller-screen-doesnt-work
- Question author: Hakan-san
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76934525
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76934418/tailwind-using-bigger-percentage-of-width-on-smaller-screen-doesnt-work/76934525#76934525
- Question author: Hakan-san

### Answer Markdown

The provided codes in the question work visibly during testing. This was the expected outcome, as we are discussing default Tailwind CSS classes.

By default, you can see the `sm`/`md` view. After running, in the top right corner, you will find a "Full page" link. Clicking on it allows you to see how the `lg:` code works.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <!-- Your First Code -->
    <div class="inline-flex flex-wrap w-full lg:w-1/2 mx-auto justify-center bg-red-500">
      Test
    </div>

    <!-- Your Second Code -->
    <div class="inline-flex flex-wrap w-1/2 lg:w-full mx-auto justify-center bg-orange-500">
      Test
    </div>

<!-- end snippet -->

If you're developing using TailwindCSS, never forget to execute the `npm run dev` command when using Vite.

If you're specifically working with the tailwind CLI, then following the documentation, you can achieve automatic native code generation during development using the command:

* [TailwindCSS with Tailwind CLI](https://tailwindcss.com/docs/installation) - TailwindCSS Docs
* [TailwindCSS with Vite](https://tailwindcss.com/docs/guides/vite) - TailwindCSS Docs
* [TailwindCSS with CDN](https://stackoverflow.com/a/76516937/15167500) - StackOverflow

##### From TailwindCSS v4
```
npm install tailwindcss @tailwindcss/cli
```
```
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
```

##### Until TailwindCSS v3
```
npm install -D tailwindcss@3
npx tailwindcss init
```
```
npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch
```
