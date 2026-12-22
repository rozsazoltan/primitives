# Stack Overflow Question 79516555

- Question ID: 79516555
- Title: How to Install Tailwind CSS and Implement Figma Design Tokens in Optimizely CMS?
- URL: https://stackoverflow.com/questions/79516555/how-to-install-tailwind-css-and-implement-figma-design-tokens-in-optimizely-cms
- Question author: Jay Thakkar
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have recently started learning Optimizely CMS, and I need to implement the frontend structure for my project. As part of this, I need to install Tailwind CSS and integrate Figma design tokens.

I created a FED (frontend) folder inside my Optimizely CMS project to manage styles separately.

Installed Tailwind CSS using:


```
npm install -D tailwindcss postcss autoprefixer
```

Generated the Tailwind config file:


```
npx tailwindcss init -p
```

Updated tailwind.config.js to include Optimizely CMS views (.cshtml files) in the content array.

Added Tailwind directives (@tailwind base; @tailwind components; @tailwind utilities;) in my CSS file.

Tried to integrate Figma design tokens by manually adding colors and spacing in tailwind.config.js.

What I Expected:

Tailwind CSS should be applied correctly to my Razor views.
Figma design tokens should be easily imported and used in Tailwind without manually adding each one.
