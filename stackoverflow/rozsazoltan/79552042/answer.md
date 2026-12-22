# Stack Overflow Question 79552042 — Answers

- Question ID: 79552042
- Question title: Tailwind padding settings for container
- Question URL: https://stackoverflow.com/questions/79552042/tailwind-padding-settings-for-container
- Question author: ZloiGoroh
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79552161
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79552042/tailwind-padding-settings-for-container/79552161#79552161
- Question author: ZloiGoroh

### Answer Markdown

The problem is that you are asking the container to be `100%` in size from xl onward. However, it adjusts the padding relative to this, like this:

```
@media (min-width: 100%) { /* Error */
    .container {
        max-width: 100%;
        padding-right: 40px;
        padding-left: 40px;
    }
}
```

But this would not be valid syntax, as only calculable values like `px`, `em`, `rem`, `vw`, etc. should be used. See:

```
@media (min-width: 100vw) {
    .container {
        max-width: 100vw;
        padding-right: 40px;
        padding-left: 40px;
    }
}
```

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        screens: {
          xs: '375px',
          sm: '576px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          xxl: '1400px'
        },
        container: {
          center: true,

          padding: {
            DEFAULT: '20px',
            xl: '40px',
          },

          screens: {
            DEFAULT: '1280px',
            xl: '100vw', // instead of '100%',
          }
        },
      },
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="container bg-gray-100">
      <h1 class="text-2xl font-bold text-center">Tailwind Container Example</h1>
      <p class="text-center mt-4 bg-red-200">
        Click to Full Page for XL
      </p>
    </div>

<!-- end snippet -->

And it's important to note that in this case, `100vw` might be smaller than `1280px`, so it could take effect earlier on smaller screens. I would rather use fixed values for more reliable results.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        screens: {
          xs: '375px',
          sm: '576px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          xxl: '1400px'
        },
        container: {
          center: true,

          padding: {
            DEFAULT: '20px',
            xl: '40px',
          },

          screens: {
            DEFAULT: '1280px',
            xl: '1400px', // instead of '100%',
          }
        },
      },
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="container bg-gray-100">
      <h1 class="text-2xl font-bold text-center">Tailwind Container Example</h1>
      <p class="text-center mt-4 bg-red-200">
        Click to Full Page for XL
      </p>
    </div>

<!-- end snippet -->
