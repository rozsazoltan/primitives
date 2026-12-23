# Stack Overflow Question 64677873

- Question ID: 64677873
- Title: how to create a tailwindcss plugin for background with gradient?
- URL: https://stackoverflow.com/questions/64677873/how-to-create-a-tailwindcss-plugin-for-background-with-gradient
- Question author: Pranta
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am new to tailwind and I can't create this plugin for background image with opacity. 

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const plugin = require('tailwindcss/plugin');

    module.exports = plugin.withOptions(() => {
        return function({addUtilities}) {
            addUtilities({
                '.bg-img-with-opacity': {
                    'background': 'linear-gradient(
                        rgba(43, 108, 176, 0.9),
                        rgba(43, 108, 176, 0.9)
                    ),
                    url('../images/background-1.jpg')',
                }
            })
        }
    })

<!-- end snippet -->

The problem here is that I am using two values with a comma and it's not allowed for an object. Thanks in advance. 
