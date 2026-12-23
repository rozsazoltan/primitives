# Stack Overflow Question 79716345

- Question ID: 79716345
- Title: How to add custom color for theming in Nuxt UI?
- URL: https://stackoverflow.com/questions/79716345/how-to-add-custom-color-for-theming-in-nuxt-ui
- Question author: DazzRune
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am following a very basic instruction from the [doc][1].
``` lang-js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'

export default defineConfig({
  plugins: [
    vue(),
    ui({
      ui: {
        colors: {
          tertiary: 'indigo'  // my color
        }
      },
      theme: {
        colors: [
          'primary',
          'secondary',
          'tertiary', // my color
          'info',
          'success',
          'warning',
          'error'
        ]
      }
    })
  ]
})
```
[The result is in the pic][2]
(Type ""tertiary"" cannot be assigned to type ""primary" | "secondary" | "success" | "info" | "warning" | "error" | "neutral" | undefined"). And color does not apply in runtime.

I also added my shades to the theme (even added static), it doesn’t help:
```lang-css
@import "tailwindcss";
@import "@nuxt/ui";

@theme {
	--color-indigo-50: #edf0ff;
	--color-indigo-100: #dfe2ff;
	--color-indigo-200: #c4caff;
	--color-indigo-300: #a1a7ff;
	--color-indigo-400: #7d7bfe;
	--color-indigo-500: #695cf8;
	--color-indigo-600: #6145ed;
	--color-indigo-700: #4f31d1;
	--color-indigo-800: #402ba8;
	--color-indigo-900: #372a85;
	--color-indigo-950: #22194d;	
}
```
Overriding existing primary colors works fine, but it's not as flexible.

Nuxt UI v3.3

  [1]: https://ui.nuxt.com/getting-started/theme#extend-colors
  [2]: https://i.sstatic.net/oJIZH7cA.png
