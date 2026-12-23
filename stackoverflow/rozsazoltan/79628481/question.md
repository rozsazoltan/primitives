# Stack Overflow Question 79628481

- Question ID: 79628481
- Title: CSS-first Google Font declaration doesn't work with @theme
- URL: https://stackoverflow.com/questions/79628481/css-first-google-font-declaration-doesnt-work-with-theme
- Question author: Aarav Raj
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

This is my code, I tried adding config file but from documentation I saw it can be done like this:
```css
@theme {
  --font-sans: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  --font-serif: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  /* ... */
}
```

I tried similar in my code but it's not working:
```css
@import url('https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');

@import "tailwindcss";

@theme {
  --font-Lato : "Lato" ,
  --font-PlayfairDisplay : "Playfair Display"
}
```
