# Stack Overflow Question 79578358 — Answers

- Question ID: 79578358
- Question title: How to make an upside down trapezoid border with a gap in the middle for a navbar?
- Question URL: https://stackoverflow.com/questions/79578358/how-to-make-an-upside-down-trapezoid-border-with-a-gap-in-the-middle-for-a-navba
- Question author: we aint
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79578760
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79578358/how-to-make-an-upside-down-trapezoid-border-with-a-gap-in-the-middle-for-a-navba/79578760#79578760
- Question author: we aint

### Answer Markdown

### TailwindCSS

I added a border to the left and right sides. This is my blue line. By default, you can easily `skew` the div with the skew class, but this also skews the content:

* [Transforms: `skew`](https://tailwindcss.com/docs/skew) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex items-center justify-center gap-4">
      <!-- Left -->
      <div class="skew-x-[12deg] border-t border-b border-l border-blue-500 px-6 py-3">
        <div class="flex gap-6 text-sm text-blue-800 font-bold">
          <a href="#">SERVICES</a>
        </div>
      </div>

      <!-- Center -->
      <div class="w-[110px] h-[85px] flex items-center justify-center">
        <img src="https://tailwindcss.com/_next/static/media/tailwindcss-logotype.a1069bda.svg" class="w-full h-full object-contain" alt="Logo">
      </div>

      <!-- Right -->
      <div class="skew-x-[-12deg] border-t border-b border-r border-blue-500 px-6 py-3">
        <div class="flex gap-6 text-sm text-blue-800 font-bold">
          <a href="#">CONTACT</a>
        </div>
      </div>
    </div>

<!-- end snippet -->

To prevent the content from being skewed, you need to apply an opposite-direction skew to the inner content, something like this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex items-center justify-center gap-4">
      <!-- Left -->
      <div class="skew-x-[12deg] border-t border-b border-l border-blue-500 px-6 py-3">
        <!-- here -12deg -->
        <div class="skew-x-[-12deg] flex gap-6 text-sm text-blue-800 font-bold">
          <a href="#">SERVICES</a>
        </div>
      </div>

      <!-- Center -->
      <div class="w-[110px] h-[85px] flex items-center justify-center">
        <img src="https://tailwindcss.com/_next/static/media/tailwindcss-logotype.a1069bda.svg" class="w-full h-full object-contain" alt="Logo">
      </div>

      <!-- Right -->
      <div class="skew-x-[-12deg] border-t border-b border-r border-blue-500 px-6 py-3">
        <!-- here 12deg -->
        <div class="skew-x-[12deg] flex gap-6 text-sm text-blue-800 font-bold">
          <a href="#">CONTACT</a>
        </div>
      </div>
    </div>

<!-- end snippet -->

In order for the border to gradually fade towards the center, extra modifications are needed.

Instead of a border, I added 3 divs to the left and right containers. These are used to draw the different parts of the border. I position the 3 inner divs absolutely relative to the parent relative div on all 3 sides. Their widths can be adjusted individually. The outer div is a single color. The top and bottom divs fade inward. You can adjust the degree of fading and set it however you like.

* [Adding a linear gradient](https://tailwindcss.com/docs/background-image#adding-a-linear-gradient) - TailwindCSS v4 Docs
* [Using a custom value](https://tailwindcss.com/docs/background-image#using-a-custom-value) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex items-center justify-center gap-4 relative">

      <!-- Left -->
      <div class="relative skew-x-[12deg] px-6 py-3">
        <div class="absolute inset-y-0 left-0 w-px bg-gradient-to-r bg-blue-500"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-blue-500 to-transparent"></div>
        <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-blue-500 to-transparent"></div>

        <!-- Inner content -->
        <div class="skew-x-[-12deg] flex gap-6 text-sm text-blue-800 font-bold relative z-10">
          <a href="#">SERVICES</a>
        </div>
      </div>

      <!-- Center logo -->
      <div class="w-[110px] h-[85px] flex items-center justify-center z-10">
        <img src="https://tailwindcss.com/_next/static/media/tailwindcss-logotype.a1069bda.svg" class="w-full h-full object-contain" alt="Logo">
      </div>

      <!-- Right -->
      <div class="relative skew-x-[-12deg] px-6 py-3">
        <div class="absolute inset-y-0 right-0 w-px bg-blue-500"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-l from-blue-500 to-transparent"></div>
        <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-l from-blue-500 to-transparent"></div>

        <!-- Inner content -->
        <div class="skew-x-[12deg] flex gap-6 text-sm text-blue-800 font-bold relative z-10">
          <a href="#">CONTACT</a>
        </div>
      </div>
    </div>


<!-- end snippet -->

### Native CSS

If someone is looking for a similar solution but doesn't want to use TailwindCSS, here's what my third example looks like in compiled CSS:

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .flex-container {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      position: relative;
    }

    /* Skewed containers */
    .skew-left,
    .skew-right {
      position: relative;
      padding: 0.75rem 1.5rem; /* py-3 px-6 */
    }

    /* Inner content (unskewed text) */
    .inner-content-left,
    .inner-content-right {
      display: flex;
      gap: 1.5rem;
      font-size: 0.875rem;
      font-weight: bold;
      color: #1e40af; /* text-blue-800 */
      position: relative;
      z-index: 10;
    }

    /* Skew */
    .skew-left {
      transform: skewX(12deg);
    }
    .inner-content-left {
      transform: skewX(-12deg);
    }

    .skew-right {
      transform: skewX(-12deg);
    }
    .inner-content-right {
      transform: skewX(12deg);
    }

    /* Borders and gradients */
    .vertical-line-left,
    .vertical-line-right {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 1px;
      background-color: #3b82f6; /* bg-blue-500 */
    }

    .vertical-line-left {
      left: 0;
    }

    .vertical-line-right {
      right: 0;
    }

    .top-line-left,
    .bottom-line-left,
    .top-line-right,
    .bottom-line-right {
      position: absolute;
      left: 0;
      right: 0;
      height: 1px;
    }

    .top-line-left {
      top: 0;
      background: linear-gradient(to right, #3b82f6, transparent);
    }

    .bottom-line-left {
      bottom: 0;
      background: linear-gradient(to right, #3b82f6, transparent);
    }

    .top-line-right {
      top: 0;
      background: linear-gradient(to left, #3b82f6, transparent);
    }

    .bottom-line-right {
      bottom: 0;
      background: linear-gradient(to left, #3b82f6, transparent);
    }

    /* Logo section */
    .logo-wrapper {
      width: 110px;
      height: 85px;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
    }

    .logo-wrapper img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }


<!-- language: lang-html -->

    <div class="flex-container">
      <!-- Left -->
      <div class="skew-left">
        <div class="vertical-line-left"></div>
        <div class="top-line-left"></div>
        <div class="bottom-line-left"></div>

        <div class="inner-content-left">
          <a href="#">SERVICES</a>
        </div>
      </div>

      <!-- Center -->
      <div class="logo-wrapper">
        <img src="https://tailwindcss.com/_next/static/media/tailwindcss-logotype.a1069bda.svg" alt="Logo" />
      </div>

      <!-- Right -->
      <div class="skew-right">
        <div class="vertical-line-right"></div>
        <div class="top-line-right"></div>
        <div class="bottom-line-right"></div>

        <div class="inner-content-right">
          <a href="#">CONTACT</a>
        </div>
      </div>

    </div>


<!-- end snippet -->
