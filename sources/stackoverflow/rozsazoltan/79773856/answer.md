# Stack Overflow Question 79773856 — Answers

- Question ID: 79773856
- Question title: Auto min width with max width limit in tailwindcss
- Question URL: https://stackoverflow.com/questions/79773856/auto-min-width-with-max-width-limit-in-tailwindcss
- Question author: Fonty
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79773872
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79773856/auto-min-width-with-max-width-limit-in-tailwindcss/79773872#79773872
- Question author: Fonty

### Answer Markdown

Well, in TailwindCSS, the necessary utilities look like this:

```html
<div className={"relative inline-block"}>
  Hello World

  <div
    className={"absolute top-[100%] left-1/2 -translate-x-1/2 mt-[8px] bg-[#333] text-[#fff] py-[6px] px-[10px] rounded-[4px] text-[14px] whitespace-normal [word-break:break-word] max-w-(--max-width) w-max"}
    style={{
      "--max-width": `${maxWidth}px`,
    }}
  >
    Hello Title
  </div>
</div>
```

It's important to avoid dynamic values, so you can pass a JS variable through a CSS variable if needed: `max-w-(--max-width)`, and then manipulate the value of `--max-width` in CSS. See more:
* [How do you reference dynamic classes/utilities using a JS variable and pass them through in the class attribute inline in HTML?](https://stackoverflow.com/a/79769250/15167500)

Not every value for the `break-*` utilities exists by default. There is a utility for `break-all`, but you're using `break-word` value for `word-brake` property. That's why you need to use an arbitrary value like this: `[word-break:break-word]` (**Deprecated**: read more below).
* [Typography: `word-break`](https://tailwindcss.com/docs/word-break)

Why doesn't the `break-word` utility exist, and why don't we use the `break-word` value for the `word-break` property?
> ```css
> word-break: break-word; /* deprecated */
> ```
>
> Source: [`word-break` CSS property](https://developer.mozilla.org/en-US/docs/Web/CSS/word-break) - MDN Docs

It has been deprecated. Instead, the correct approach is `overflow-wrap: break-word;` like this:
* [Alternative for `word-break: break-word`](https://stackoverflow.com/q/47413677/15167500)

In TailwindCSS, this is handled by the `break-words` utility.

```html
<div className={"relative inline-block"}>
  Hello World

  <div
    className={"absolute top-[100%] left-1/2 -translate-x-1/2 mt-[8px] bg-[#333] text-[#fff] py-[6px] px-[10px] rounded-[4px] text-[14px] whitespace-normal break-[break-word] max-w-(--max-width) w-max"}
    style={{
      "--max-width": `${maxWidth}px`,
    }}
  >
    Hello Title
  </div>
</div>
```
