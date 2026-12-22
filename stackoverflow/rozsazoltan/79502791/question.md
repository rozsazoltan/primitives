# Stack Overflow Question 79502791

- Question ID: 79502791
- Title: How to change Daisyui's built-in theme with custom colors?
- URL: https://stackoverflow.com/questions/79502791/how-to-change-daisyuis-built-in-theme-with-custom-colors
- Question author: Халиука Б.
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to change Daisyui's built-in light and dark theme with custom colors.
I'm working with React.js, daisyui 5.0.2

I've read their document [here ](https://daisyui.com/docs/themes/)and followed the steps exactly to no avail.

Currently, the light/dark theme is applied but the custom colors won't load.

**Here's my App.css file:**

```
@tailwind base;
@tailwind components;
@tailwind utilities;
@import "tailwindcss";

@plugin "daisyui" {
  themes: light --default, dark --prefersdark;
}

@plugin "daisyui/theme" {
  name: "light";
  default: true;
  
  --color-primary: oklch(60% 0.2 140);
  --color-secondary: oklch(20% 0.01 0);
  --color-accent: oklch(80% 0.2 85);
  --color-neutral: oklch(100% 0 0);
  --color-base-100: oklch(15% 0.01 0);
  --color-base-200: oklch(98% 0.01 0);
  --color-base-300: oklch(85% 0.01 240);
  --color-info: oklch(55% 0.25 260);
  --color-success: oklch(70% 0.2 140);
  --color-warning: oklch(80% 0.15 80);
  --color-error: oklch(60% 0.3 30);
}

@plugin "daisyui/theme" {
  name: "dark";
  prefersdark: true;
  
  --color-primary: oklch(60% 0.2 140); 
  --color-secondary: oklch(25% 0.01 0); 
  --color-accent: oklch(80% 0.2 85);
  --color-neutral: oklch(20% 0.01 0);
  --color-base-100: oklch(10% 0.01 0);
  --color-base-200: oklch(15% 0.01 0); 
  --color-base-300: oklch(20% 0.01 0);
  --color-info: oklch(50% 0.25 260);
  --color-success: oklch(55% 0.2 140);
  --color-warning: oklch(75% 0.15 80);
  --color-error: oklch(55% 0.3 30);
}
```

Things I've tried but didn't work:
- Modifying the tailwind.config.js file to add daisyui plugin, and add custom theme or overwrite the built-in light and dark theme like so:

```
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
    fontFamily: {
      sans: ["Open Sans", "sans-serif"],
    },
  },
  daisyui: {
    themes: [
      {
        mytheme: {
          primary: "#27C432",
          secondary: "#222222",
          accent: "#FFC456",
          neutral: "#FFFFFF",
          "base-100": "#1E1E1E",
          "base-200": "#F9F9F9",
          "base-300": "#D0D5DD",
          info: "#436dfe",
          success: "#7af38a",
          warning: "#FFB01C",
          error: "#ff0000",
        },
      },
    ],
  },
  plugins: [require("daisyui")],
};

```
After adding the custom theme, I added data-theme="mytheme" to my html but it didn't work.
