# Stack Overflow Question 79689061

- Question ID: 79689061
- Title: Color overrides in theme.extend.colors not applying to aliased classes in config
- URL: https://stackoverflow.com/questions/79689061/color-overrides-in-theme-extend-colors-not-applying-to-aliased-classes-in-config
- Question author: cc3
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm working on a Tailwind CSS configuration where I'm overriding some default color values (for example, `cyan.400`) inside `theme.extend.colors`. I'm also defining aliased color tokens (such as `button-primary-default-bg`) that reference those colors.

However, the aliased classes are not picking up the overridden color values - they still use Tailwind's original colors instead of my custom ones.

Here's a slimmed-down version of my `tailwind.config.js` to illustrate the issue:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const defaultTheme = require("tailwindcss/defaultTheme");
    const colors = require("tailwindcss/colors");

    module.exports = {
      content: [
        "./app/views/**/*.{erb,html}",
      ],
      darkMode: "selector",
      theme: {
        extend: {
          colors: {
            ...colors, // keeping other Tailwind utility colors available
              cyan: {
              ...colors.cyan,
              400: "#01C5D1", // My custom cyan.400
            },
            "button-primary-default-bg": {
              DEFAULT: colors.blue[600], // Light mode: uses default Tailwind color
              dark: colors.cyan[400],    // Dark mode: should pick up my override but does not
            },
          },
        },
      },
      plugins: [],
    };


<!-- end snippet -->

**What I expect:**
The class using `theme('colors.button-primary-default-bg.dark')` in dark mode should result in a background of `#01C5D1` (my `cyan.400` override).

**What happens instead:**
It still uses the original Tailwind `cyan.400` color (`#22d3ee`), not my overridden value.

I've tried moving the `...colors` spread both above and below my overrides, but no matter what, the alias (`button-primary-default-bg`) seems to reference the original imported colors object, not the extended theme.

I also tried putting the color override code into `theme.colors` instead of `theme.extend.colors`, and that had no positive effect either.
