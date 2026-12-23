# Stack Overflow Question 75147330

- Question ID: 75147330
- Title: How to use custom CSS colors in my tailwind preset?
- URL: https://stackoverflow.com/questions/75147330/how-to-use-custom-css-colors-in-my-tailwind-preset
- Question author: Louis Emard
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using tailwind 3 with multiple color themes and that theme will be used in multiple apps. I want to make a preset and add it as a dependency on my repos but I have the following problem : 

My themes rely heavily on CSS variables to work. Its structured like that:  
**index.css**
```css
@layer base {
    :root {
        --default-color: 255,255,255;
    }
    #bright-theme {
        --default-color: 0,0,0;
    }
    /* Next themes here */
}
```
  
**tailwind-config.js**
```js
module.exports={
    theme: {
        extend: {
            colors: {
                'element-base': `rgba(var(--default-color))`,
                // etc...
            }
        }
    }
}
```
Is there a way to ship css variables with my themes ? Otherwise there's no point at doing this. I can change the structure of the preset/theme if needed. I can't use the `dark mode` option from tailwind as I have more than one variant.

This setup works locally but I'd like to be able to export it from a npm package for example but I can't figure a way to make the CSS variables approach work with [Tailwind presets][1]


  [1]: https://tailwindcss.com/docs/presets
