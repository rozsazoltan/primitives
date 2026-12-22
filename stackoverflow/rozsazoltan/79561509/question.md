# Stack Overflow Question 79561509

- Question ID: 79561509
- Title: Add custom theme spacing to unocss for tailwind 4 preset
- URL: https://stackoverflow.com/questions/79561509/add-custom-theme-spacing-to-unocss-for-tailwind-4-preset
- Question author: Arseniy
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I can't configure additional spacing values for the tailwind 4 preset

```
import { defineConfig } from "unocss";
import { presetAttributify } from "@unocss/preset-attributify";
import presetWind from "@unocss/preset-wind4";

export default defineConfig({
  presets: [ presetWind()],
  theme: {
    colors: {
      veryCool: "#0ff",
    },
    spacing: {
      md: "24rem",
    },
  },
});
```

 Usage example `<div class="text-very-cool p-md">12312</div>` 
 Paddings are expected to be 24rem

C **@unocss/preset-wind3** works fine, how to configure for **@unocss/preset-wind4**?
