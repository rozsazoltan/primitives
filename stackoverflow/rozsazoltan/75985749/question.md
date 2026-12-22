# Stack Overflow Question 75985749

- Question ID: 75985749
- Title: React components library with tailwind and obfuscated class names
- URL: https://stackoverflow.com/questions/75985749/react-components-library-with-tailwind-and-obfuscated-class-names
- Question author: Fausto Sanchez
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm building a components library to use internally in my company by many other applications. I'm currently using tailwind on the library to build the components, but the other applications may or may not use tailwind.

I'm having an issue with those applications that use tailwind, because its like two instances of tailwind are installed on the final application and I'm experiencing some classes collision and some weird behaviour.

Is there any way I could modify the `rollup.config.js` file to compile class names to hashes?

Should I use styled-components or some CSS in JS library?

I want to keep the styles of the components library on a external CSS file for performance and SEO improves.
