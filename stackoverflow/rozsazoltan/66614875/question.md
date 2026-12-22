# Stack Overflow Question 66614875

- Question ID: 66614875
- Title: How can I enable TailwindCSS IntelliSense outside of "className"?
- URL: https://stackoverflow.com/questions/66614875/how-can-i-enable-tailwindcss-intellisense-outside-of-classname
- Question author: fruxo
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using the tailwind CSS intellisense vscode extension, and it seems to only work when typing inside a  className property.

I'm using a package called cntl https://www.npmjs.com/package/cntl to help write more maintainable classNames, however, using this package, I lose the intelliSense support.

Is there any way to manually configure so that I get the intelliSense when writing my cntl?

<!-- language: lang-js -->

    const title = cntl`
      text-3xl
      // I'd like intellisense here
    `
