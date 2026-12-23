# Stack Overflow Question 79540363 — Answers

- Question ID: 79540363
- Question title: Why does my tailwindcss styled select look different to the example HyperUI element?
- Question URL: https://stackoverflow.com/questions/79540363/why-does-my-tailwindcss-styled-select-look-different-to-the-example-hyperui-elem
- Question author: D.G. Redd
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79540789
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79540363/why-does-my-tailwindcss-styled-select-look-different-to-the-example-hyperui-elem/79540789#79540789
- Question author: D.G. Redd

### Answer Markdown

Although [tatachiblob provided](https://stackoverflow.com/a/79540569/15167500) the correct answer, [it contained a lot of misleading information](https://stackoverflow.com/questions/79540363/why-does-my-tailwindcss-styled-select-look-different-to-the-example-hyperui-elem#comment140272654_79540569). Therefore, I feel the need to post another response that focuses solely on the question.

TailwindCSS does not include form styling by default; this is provided by a separate `@tailwindcss/forms` plugin, which can be added to your code as follows:

* [`tailwindlabs/tailwindcss-forms`](https://github.com/tailwindlabs/tailwindcss-forms) - GitHub
* [`@plugin` directive](https://tailwindcss.com/docs/functions-and-directives#plugin-directive) - TailwindCSS v4 Docs

```none
npm install @tailwindcss/forms
```

**./resources/css/app.css**
```css
@import "tailwindcss";
@plugin "@tailwindcss/forms";  /* added forms plugin */
```

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/WbwkQICTv4?file=css)
