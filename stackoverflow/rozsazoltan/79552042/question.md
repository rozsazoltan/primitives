# Stack Overflow Question 79552042

- Question ID: 79552042
- Title: Tailwind padding settings for container
- URL: https://stackoverflow.com/questions/79552042/tailwind-padding-settings-for-container
- Question author: ZloiGoroh
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I use TailwindCSS v3 in a Nuxt project a have following settings:

    postcss: {
      plugins: {
        tailwindcss: {
          content: ['./src/**/*.{scss,vue}'],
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
                xl: '100%',
              }
            },
          },
        },
      },
    },

And it works perfectly fine except for container padding. It always uses default settings. In styles I see it overrides padding for the same value.

[![enter image description here][1]][1]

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
            xl: '100%',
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


  [1]: https://i.sstatic.net/H3X7BlzO.png
