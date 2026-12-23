# Stack Overflow Question 64663368

- Question ID: 64663368
- Title: Background Image with opacity in TailwindCSS
- URL: https://stackoverflow.com/questions/64663368/background-image-with-opacity-in-tailwindcss
- Question author: Pranta
- Answer author: rozsazoltan
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to recreate a project from vanilla CSS to TailwindCSS. But I tried a lot of options and failed badly. 

This is the CSS code:

```css
header {
  background: linear-gradient(rgba(135, 80, 156, 0.9), rgba(135, 80, 156, 0.9)), url(img/hero-bg.jpg);
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center;
  background-attachment: fixed;
  position: relative;
}
```    

Can anyone transform this code to the equivalent TailwindCSS code (using utilities)?
