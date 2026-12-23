# Stack Overflow Question 77057544

- Question ID: 77057544
- Title: How to force light mode for certain elements?
- URL: https://stackoverflow.com/questions/77057544/how-to-force-light-mode-for-certain-elements
- Question author: mbaytas
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a site built using Tailwind CSS, designed almost entirely in dark mode.

Since I use [Radix Colors](https://www.radix-ui.com/colors) (via [windy-radix-palette](https://github.com/brattonross/windy-radix-palette)), which adapt automatically in light/dark mode, I'm switching the entire site to dark mode using the ['class' strategy](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) in Tailwind CSS, by applying the `dark` class to my `body` tag:

    <body class="dark">


However, there are certain small sections in the website where I'd like to switch to light mode.

Tailwind CSS allows any element to switch to dark mode using the `dark` class, but a corresponding `light` or `not-dark` class does not seem to exist, which would allow me to switch to light mode in certain places, on a site that's designed to be mostly dark by default.

**How can I force light mode on certain elements that are situated inside a `dark` parent?**

Something like this would be ideal:

    <div class="not-dark>
