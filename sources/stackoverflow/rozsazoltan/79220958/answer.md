# Stack Overflow Question 79220958 — Answers

- Question ID: 79220958
- Question title: Tailwind removes dynamically generated classes when using utilities like cn and custom prefixes
- Question URL: https://stackoverflow.com/questions/79220958/tailwind-removes-dynamically-generated-classes-when-using-utilities-like-cn-and
- Question author: Misha Nesteruk
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79571304
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79220958/tailwind-removes-dynamically-generated-classes-when-using-utilities-like-cn-and/79571304#79571304
- Question author: Misha Nesteruk

### Answer Markdown

TailwindCSS parses static strings. It's not capable of interpreting the result of a function. As the documentation clearly states, it can only recognize class names that appear directly in the code.

* [Dynamic class names](https://v3.tailwindcss.com/docs/content-configuration#dynamic-class-names) - TailwindCSS v3 Docs

If you want to introduce shortcuts or aliases, you'll need to write a TailwindCSS plugin that can merge or transform certain syntax for Tailwind to understand.

```html
<div className={cn("text-black", "[&_p]:bg-red-200 [&_p]:absolute"))}>
  ...
</div>
```

However, it is a popular idea that can group class names using some syntax to avoid repetition of certain variants.

* [`tailwindlabs/tailwindcss` Grouping variants together #8337](https://github.com/tailwindlabs/tailwindcss/discussions/8337)

Even if you write some plugin, it’s important to write syntax instead of a function (which only returns the correct result at runtime), so that TailwindCSS can interpret it when generating the compiled CSS. For example, something like this:

```html
<div className={cn("text-black [&_p]:(bg-red-200,absolute)"))}>
  ...
</div>
```

**Note**: _This doesn't work by default, but there are TailwindCSS plugins available that offer similar syntax._
