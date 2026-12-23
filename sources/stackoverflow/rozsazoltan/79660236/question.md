# Stack Overflow Question 79660236

- Question ID: 79660236
- Title: DaisyUI not working in Next.js 14 with Tailwind CSS 4.1.8 - Tailwind config file created manually
- URL: https://stackoverflow.com/questions/79660236/daisyui-not-working-in-next-js-14-with-tailwind-css-4-1-8-tailwind-config-file
- Question author: FatemehSayad
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using the latest versions of Tailwind CSS and Next.js 14.

I noticed that the `tailwind.config.ts` file was not generated automatically, so I created it manually:

In my `global.css`, I only have this line:
```css
@import "tailwindcss";
```

The Tailwind styles work fine, but DaisyUI styles are not applied at all.

Here is my `package.json` dependencies related to Tailwind and DaisyUi:
```json
{
  "devDependencies": {
    "daisyui": "^5.0.43",
    "tailwindcss": "^4.1.8",
    "@tailwindcss/postcss": "^4",
    "autoprefixer": "^10.4.21"
  }
}
```

I'm not sure why DaisyUI is not working. What could be missing in my setup?

What I've done:
- Manually created `tailwind.config.ts` with DaisyUI included in the plugins array
- Installed DaisyUI via npm and confirmed it's listed in `package.json`
- Tailwind utilities work fine

What's not working:
- DaisyUI components and themes are not applying

Expected behavior:
- DaisyUI components and styles (e.g., btn, alert, card, etc.) should work as expected alongside Tailwind.
