# Stack Overflow Question 79651611 — Answers

- Question ID: 79651611
- Question title: Override taildwindcss flex-1 style in v4
- Question URL: https://stackoverflow.com/questions/79651611/override-taildwindcss-flex-1-style-in-v4
- Question author: Ivo Udelsmann
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79651615
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79651611/override-taildwindcss-flex-1-style-in-v4/79651615#79651615
- Question author: Ivo Udelsmann

### Answer Markdown

### Update

As I expected, they confirmed that `@utility` does not currently override the original utilities, but a future update in that direction might be planned. For more details, see Robin's response:
* [`tailwindlabs/tailwindcss` #18215 - When overriding flex-1, two utilities are generated](https://github.com/tailwindlabs/tailwindcss/issues/18215)

Since the utilities layer is weaker than the base, I suggest overriding it in the base layer with a more specific class:
```css
@layer base {
  .flex-1 {
    flex: 1 1 0px;
  }
}
```

### Original

The `flex-1` is a [predefined utility](https://tailwindcss.com/docs/flex#basic-example) (with `flex: 1;` CSS property). To override its properties from version 4 onwards, simply use the [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive).

```css
@utility flex-1 {
  flex: 1 1 0px;
}
```

If you want to override all `flex-<number>` utilities and set their `flex-basis` value to `0px`, use the following:

```css
@utility flex-* {
  flex: --value(integer, [*]) 1 0px;
}
```
