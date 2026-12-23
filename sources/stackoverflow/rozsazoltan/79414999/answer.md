# Stack Overflow Question 79414999 — Answers

- Question ID: 79414999
- Question title: The cursor-pointer is not only active over the text
- Question URL: https://stackoverflow.com/questions/79414999/the-cursor-pointer-is-not-only-active-over-the-text
- Question author: user29114910
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79416312
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79414999/the-cursor-pointer-is-not-only-active-over-the-text/79416312#79416312
- Question author: user29114910

### Answer Markdown

Well, I created a very clean reproduction with a single Text component. This can trigger the "block" style appearance you described, where the pointer cursor style applies to the entire block.

```html
<Text style={{
  cursor: 'pointer',
}}>Hello World</Text>
```

* [Playground with a `<Text>` component](https://snack.expo.dev/uS6BWcajC_cYB4KiKpMzh)

However, if I wrap this Text component in another Text component, the issue disappears. This is an interesting behavior for me, but it still triggers the requested functionality, where the cursor pointer is only active over the text.

```html
<Text>
  <Text style={{
    cursor: 'pointer',
  }}>Hello World</Text>
</Text>
```

* [Playground with a parent & sub `<Text>` components](https://snack.expo.dev/LuljJ7uFp6e7dagc6J72c)

It seems that if my two `Text` components stay within the `View` element, it works, but if I place them inside a `Pressable`, it doesn't work at all.

I'm not a big expert, but the point of the `Pressable` component is that it fills the entire space, so it makes sense that it would interpret the cursor as a block in that case.

* https://reactnative.dev/docs/pressable
