# Stack Overflow Question 70597881 — Answers

- Question ID: 70597881
- Question title: Exclude a class being tree-shaken by Tailwind
- Question URL: https://stackoverflow.com/questions/70597881/exclude-a-class-being-tree-shaken-by-tailwind
- Question author: Jonathan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79745895
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/70597881/exclude-a-class-being-tree-shaken-by-tailwind/79745895#79745895
- Question author: Jonathan

### Answer Markdown

The practice you're using is incorrect. Don't use dynamic class names, e.g.: `bg-[url('${this.image}')]`.

* [Don't construct class names dynamically](https://tailwindcss.com/docs/detecting-classes-in-source-files#dynamic-class-names)
* [How to build dynamically class names with Tailwind CSS](https://stackoverflow.com/a/79745137/15167500)

If you need dynamic behavior, feel free to merge TailwindCSS with native CSS, even injecting it via the style attribute.
```js
function DynamicBackground({ image }) {
  return (
    <div
      className="w-64 h-64 bg-cover bg-center"
      style={{ backgroundImage: `url(${image})` }}
    >
      Dynamic background
    </div>
  );
}
```
```html
<DynamicBackground image="https://example.com/image1.jpg" />
<DynamicBackground image="https://example.com/image2.jpg" />
```

Or use CSS variables. The variable name is static, so it complies with the guidelines, and its value can be manipulated later with JS.
```js
function DynamicBackgroundVar({ image }) {
  return (
    <div
      className="w-64 h-64 bg-cover bg-center bg-[image:var(--bg-image)]"
      style={{ '--bg-image': `url(${image})` }}
    >
      Dynamic background with CSS variable
    </div>
  );
}
```
```html
<DynamicBackgroundVar image="https://example.com/image1.jpg" />
<DynamicBackgroundVar image="https://example.com/image2.jpg" />
```

From v4 onward, it's better to handle variables this way: bg-(image:--bg-image) instead of `bg-[image:var(--bg-image)]`.
