# Stack Overflow Question 79110395 — Answers

- Question ID: 79110395
- Question title: Tailwind Prose: How to edit link color styles?
- Question URL: https://stackoverflow.com/questions/79110395/tailwind-prose-how-to-edit-link-color-styles
- Question author: Zack Plauché
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79566735
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79110395/tailwind-prose-how-to-edit-link-color-styles/79566735#79566735
- Question author: Zack Plauché

### Answer Markdown

Since TailwindCSS v4, the order of the variants has changed. Now, the two examples work exactly the opposite. I think it makes more sense this way.

In the case of `hover:prose-a:`, the `prose-a:text-cyan-500` applies when the entire component is hovered.

```html
<div class="prose hover:prose-a:text-cyan-500">
  <p>Foo <a href="">bar</a> baz.</p>
</div>
```

In the case of `prose-a:hover:`, the `hover:text-cyan-500` applies to the `prose-a:` part, meaning only when the `prose-a:hover` is triggered, the text color of the link changes to `cyan-500`.

```html
<div class="prose prose-a:hover:text-cyan-500">
  <p>Foo <a href="">bar</a> baz.</p>
</div>
```

In TailwindCSS v3, the two types worked exactly the opposite. Since v4, I think it finally works the way you would logically expect.

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/OgAjdP7eKH)
