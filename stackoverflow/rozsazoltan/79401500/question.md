# Stack Overflow Question 79401500

- Question ID: 79401500
- Title: Inter font not working on Safari and causing strange spacing
- URL: https://stackoverflow.com/questions/79401500/inter-font-not-working-on-safari-and-causing-strange-spacing
- Question author: Giuliano Maradei
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I havea nuxt app, where i'm using nuxt/fonts to load the fonts, for some reason on safari, the font doesn't work properly, numbers have strange spacing, and also parts of the text. When trying with a different font, the problem doesn't happen.

This happens in all the app.

tailwind.config.js

    theme: {
        extend: {
            fontFamily: {
                // ! Inter shows small black heart instead of red heart
                sans: [
                    "Inter",
                    "Apple Color Emoji",
                    "Noto Color Emoji",
                    "Twemoji Mozilla",
                    "EmojiOne Color",
                    "Android Emoji",
                    "Segoe UI Emoji",
                    "sans-serif"
                ]
            },
        }
    },



[![enter image description here][1]][1]


[1]: https://i.sstatic.net/J4cClD2C.png
