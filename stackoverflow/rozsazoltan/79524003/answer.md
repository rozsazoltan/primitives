# Stack Overflow Question 79524003 — Answers

- Question ID: 79524003
- Question title: How can the listing of many repetitive identical height and width class names be shortened?
- Question URL: https://stackoverflow.com/questions/79524003/how-can-the-listing-of-many-repetitive-identical-height-and-width-class-names-be
- Question author: Moosa Haroon
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79524009
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79524003/how-can-the-listing-of-many-repetitive-identical-height-and-width-class-names-be/79524009#79524009
- Question author: Moosa Haroon

### Answer Markdown

If the width and height have the same value, use the size class, which declares both at once.

```none
2xl:h-8 2xl:w-8 md:h-6 md:w-6 sm:h-4 sm:w-4
```

Merging `w-8 h-8` can be shortened to `size-8`, etc.:

```none
2xl:size-8 md:size-6 sm:size-4
```

* [Sizing: width](https://tailwindcss.com/docs/width) - TailwindCSS v4 Docs

|Class|Styles|
|---|---|
|`size-<number>`|`width: calc(var(--spacing) * <number>);`<br>`height: calc(var(--spacing) * <number>);`|
|`size-<fraction>`|`width: calc(<fraction> * 100%);`<br>`height: calc(<fraction> * 100%);`|
