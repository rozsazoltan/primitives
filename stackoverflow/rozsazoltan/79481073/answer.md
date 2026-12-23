# Stack Overflow Question 79481073 — Answers

- Question ID: 79481073
- Question title: How to customize HeroUI Table header when isHeaderSticky prop applied?
- Question URL: https://stackoverflow.com/questions/79481073/how-to-customize-heroui-table-header-when-isheadersticky-prop-applied
- Question author: Dreamer64
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79481946
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79481073/how-to-customize-heroui-table-header-when-isheadersticky-prop-applied/79481946#79481946
- Question author: Dreamer64

### Answer Markdown

I checked [the `isHeaderSticky` example in the HeroUI](https://www.heroui.com/docs/components/table#loading-more-data) documentation, which is a working reproduction. This allowed me to see how HeroUI styled the `thead`.

```html
<thead class="[&amp;>tr]:first:rounded-lg sticky top-0 z-20 [&amp;>tr]:first:shadow-small" role="rowgroup">
  <tr role="row" class="group/tr outline-none data-[focus-visible=true]:z-10 data-[focus-visible=true]:outline-2 data-[focus-visible=true]:outline-focus data-[focus-visible=true]:outline-offset-2">
    ...
  </tr>
</thead>
```

So, the first tr children in the `thead` receive the `shadow-small` class. The first `tr` itself doesn't get an `outline`, only in focus mode. So, I just need to remove the `shadow` from the `thead` element.

Let's see how I can implement classes in the `thead`. The `<Table>` component, as you mentioned in the question, has a `classNames` attribute that accepts an array with the key `thead` alongside `th`.

```
classNames: Partial<Record<'base' | 'table' | 'thead' | 'tbody' | 'tfoot' | 'emptyWrapper' | 'loadingWrapper' | 'wrapper' | 'tr' | 'th' | 'td' | 'sortIcon', string>>

// prettier format
classNames: {
  base: "...",
  table: "...",
  thead: "...",
  // etc.
}
```

Let's pass it:

```html
<Table
  removeWrapper
  isHeaderSticky                    
  classNames={{
    thead: "[&>tr]:first:shadow-none", // or can use [&>tr]:first:!shadow-none    
  }}
>
  ...
</Table>
```

[![result][1]][1]

The `shadow-none` passed to the `tr` could work, but for the `th` (as you mentioned in the question), it's definitely not suitable, because the shadow is applied to `thead > tr:first`.

The most accurate solution would be to tell the `thead` that the first tr inside it shouldn't receive a shadow.

```
classNames={{
  thead: "[&>tr]:first:shadow-none", // this will be true only to thead > tr:first
}}
```

Alternatively, applying `first:shadow-none` to the `tr` might work, but this would not only remove the shadow from `thead > tr:first`, but also from, for example, `tbody > tr:first`.

```
classNames={{
  tr: "first:shadow-none", // this will be true to thead > tr:first, but also will be true to tbody > tr:first
}}
```


  [1]: https://i.sstatic.net/82WVzvvT.png
