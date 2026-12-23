# Stack Overflow Question 79393540

- Question ID: 79393540
- Title: How to use @keyframes in Tailwind CSS version 4?
- URL: https://stackoverflow.com/questions/79393540/how-to-use-keyframes-in-tailwind-css-version-4
- Question author: Zayd
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I just started learning Tailwind and I watched a tutorial. At first, the command `npx tailwindcss init`, which creates a file `tailwind.config.js`, didn't work for me. Error: Invalid command: init. This wasn't a problem, though, because I was able to use Tailwind classes normally. But when I wanted to create a keyframe, I saw that it should be created in `tailwind.config.js`.

I created the file manually and added the keyframe, but the keyframe didn’t work in the HTML.

```js
// tailwind.config.js
module.exports = {
    purge: {
        content: ['./build/*.html', './build/js/*.js'],
        safelist: ['animate-open-menu'], // Ensure your custom animation isn't purged
    },
    theme: {
        extend: {
            animation: {
                // Custom animation using the defined keyframes
                'open-menu': 'open-menu .5s ease-in-out forwards',
            },
            keyframes: {
                // Custom keyframes definition
                'open-menu': {
                    '0%': { transform: 'scaleY(0)' },
                    '80%': { transform: 'scaleY(1.2)' },
                    '100%': { transform: 'scaleY(1)' },
                },
            },
        },
    },
    variants: {},
    plugins: [],
};
```
