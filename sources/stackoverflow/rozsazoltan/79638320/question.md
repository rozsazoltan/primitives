# Stack Overflow Question 79638320

- Question ID: 79638320
- Title: How to overwrite container width in TailwindCSS v4?
- URL: https://stackoverflow.com/questions/79638320/how-to-overwrite-container-width-in-tailwindcss-v4
- Question author: fajriyan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

If before I did this in `tailwind.config.js` well now that file doesn't exist, just plain CSS. How do I overwrite it now?

**tailwind.config.js**
```
export default {
  theme: {
    extend: {
      screens: {
        md: "1080px",
        lg: "1280px",
      },
      container: {
        screens: {
          md: "1080px",
          lg: "1200px",
        },
      },
    },
  },
}
```

I've used various ways on the internet but haven't found the right one, using `@screen` then `@theme` which includes `--breakpoint-md: 1200px --container-md: 1200px` but it still doesn't work.


### Update

In my case if I define it like that then the background color that I use for the brekapoint test doesn't work, everything just becomes red, why is that?

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    /* I'm commenting it out because it's not necessary for the minimal reproduction. */
    /* @plugin "@tailwindcss/typography"; */
    /* @source "../views"; */
    /* @source "../../content"; */

    @theme {
      --breakpoint-*: initial;
      --breakpoint-md: 1080px;
      --breakpoint-lg: 1280px;
      --container-*: initial;
      --container-md: 1080px;
      --container-lg: 1200px;
    }
    </style>

    <div class="sm:max-sm:bg-yellow-400 lg:bg-red-800 2xl:bg-purple-800 heading-36 container mx-auto">
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Suscipit, officiis
      soluta! Unde dolorum, officia ex ab distinctio iusto, repellendus maiores
      doloribus numquam iste incidunt tempore labore! Incidunt voluptatem non
      quibusdam!
    </div>

<!-- end snippet -->
