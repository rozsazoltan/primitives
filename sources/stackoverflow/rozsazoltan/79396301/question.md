# Stack Overflow Question 79396301

- Question ID: 79396301
- Title: How can I pass parameters to a TailwindCSS plugin in a CSS-first configuration?
- URL: https://stackoverflow.com/questions/79396301/how-can-i-pass-parameters-to-a-tailwindcss-plugin-in-a-css-first-configuration
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Starting from TailwindCSS v4, it supports the CSS-first configuration. Based on that, I would like to create a plugin that accepts, for example, a single parameter, true/false. How can I then invoke this plugin in a project and pass the value of this parameter as true/false?

```js
import plugin from 'tailwindcss/plugin'

export const myPluginName = (
  custom: boolean,
) => {
  return plugin(
    ({ addUtilities, theme }) => {
      // ...
    },
  )
}
```

If I understand correctly, the plugin creation process remains the same. So, in a CSS-first configuration, I should still be able to pass parameters, right?

```css
@import "tailwindcss";

@plugin "myPluginName";
```

The documentation isn't very verbose when it comes to the search term "plugin".

> Use the @plugin directive to load a legacy JavaScript-based plugin:
> ```css
> @plugin "@tailwindcss/typography";
> ```
> The @plugin directive accepts either a package name or a local path.

* [`@plugin` directive](https://tailwindcss.com/docs/functions-and-directives#plugin-directive)
