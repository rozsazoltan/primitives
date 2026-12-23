# Stack Overflow Question 79494055

- Question ID: 79494055
- Title: How to avoid css bloat when using a tailwindcss component library?
- URL: https://stackoverflow.com/questions/79494055/how-to-avoid-css-bloat-when-using-a-tailwindcss-component-library
- Question author: wuarmin
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I built a component library that uses tailwindcss. Now I'm wondering how best to specify the source to avoid css bloat.
The ui-library offers lots of components, but my app just use a few of them. I.e.

```js
import { Button } from "shared-ui/button"; // Button contains tailwindcss classes 
```

If I add the source like this:

```css
@source "node_modules/shared-ui/dist/**/*.js'"
```
all components are parsed and unnecessary css-directives land in my result-app-css file.
How to fix this?

Thanks!
