# Stack Overflow Question 79383521 — Answers

- Question ID: 79383521
- Question title: Image taking whole space with tailwind
- Question URL: https://stackoverflow.com/questions/79383521/image-taking-whole-space-with-tailwind
- Question author: ixx
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79383666
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79383521/image-taking-whole-space-with-tailwind/79383666#79383666
- Question author: ixx

### Answer Markdown

In TailwindCSS v1, many features were still missing compared to the latest v3 or v4 releases.

> **You can't customize Tailwind's default theme**
>
> * [Using Tailwind via CDN](https://v1.tailwindcss.com/docs/installation#using-tailwind-via-cdn) - TailwindCSS v1 Docs

So, you don't have the option to use custom values, which is often seen on the internet. You can combine it with native CSS:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <link
      href="https://unpkg.com/tailwindcss@^1.0/dist/tailwind.min.css"
      rel="stylesheet"
    />

    <div class="flex flex-col md:flex-row items-center justify-between p-20">
      <div class="text-center md:text-left space-y-4">
        <h1 class="text-4xl font-bold text-green-600">App Name</h1>
        <div class="text-lg text-gray-700">Slogan blablabla</div>
        <img
          src="https://picsum.photos/1000/1000?blur=10"
          title="Download on App Store"
          class="h-12 mx-auto md:mx-0"
        />
      </div>

      <div class="flex flex-row items-end gap-4 mt-6">
        <img src="https://picsum.photos/1000/1000?blur=10" title="Watch" class="h-32 flex-none" />
        <img
          src="https://picsum.photos/1000/1000?blur=10"
          title="Phone"
          class="flex-none shrink-0 grow-0"
          style="height: 200px;"
        />
      </div>
    </div>

<!-- end snippet -->

You can either upgrade to at least v3 (stable), or to the recently released v4 (latest stable, but it's still an early release).

* [Installation: Play CDN](https://v3.tailwindcss.com/docs/installation/play-cdn) - TailwindCSS v3 Docs
* [Adding Custom Styles: Using arbitrary values: `h-[200px]`, etc.](https://v3.tailwindcss.com/docs/adding-custom-styles#using-arbitrary-values) - TailwindCSS v3 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="flex flex-col md:flex-row items-center justify-between p-20">
      <div class="text-center md:text-left space-y-4">
        <h1 class="text-4xl font-bold text-green-600">App Name</h1>
        <div class="text-lg text-gray-700">Slogan blablabla</div>
        <img
          src="https://picsum.photos/1000/1000?blur=10"
          title="Download on App Store"
          class="h-12 mx-auto md:mx-0"
        />
      </div>

      <div class="flex flex-row items-end gap-4 mt-6">
        <img
          src="https://picsum.photos/1000/1000?blur=10"
          title="Watch"
          class="h-32 flex-none"
        />
        <img
          src="https://picsum.photos/1000/1000?blur=10"
          title="Phone"
          class="h-[200px] flex-none shrink-0 grow-0"
        />
      </div>
    </div>

<!-- end snippet -->

* [Adding Custom Styles: Customizing your theme in `tailwind.config.js`](https://v3.tailwindcss.com/docs/adding-custom-styles#customizing-your-theme) - TailwindCSS v3 Docs

Or with the v3 configuration, you can create a custom height with a custom name as well:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          height: {
            unique: "200px", // Add custom height
          },
        },
      },
      plugins: [],
    };

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="flex flex-col md:flex-row items-center justify-between p-20">
      <div class="text-center md:text-left space-y-4">
        <h1 class="text-4xl font-bold text-green-600">App Name</h1>
        <div class="text-lg text-gray-700">Slogan blablabla</div>
        <img
          src="https://picsum.photos/1000/1000?blur=10"
          title="Download on App Store"
          class="h-12 mx-auto md:mx-0"
        />
      </div>

      <div class="flex flex-row items-end gap-4 mt-6">
        <img
          src="https://picsum.photos/1000/1000?blur=10"
          title="Watch"
          class="h-32 flex-none"
        />
        <img
          src="https://picsum.photos/1000/1000?blur=10"
          title="Phone"
          class="h-unique flex-none shrink-0 grow-0"
        />
      </div>
    </div>

<!-- end snippet -->
