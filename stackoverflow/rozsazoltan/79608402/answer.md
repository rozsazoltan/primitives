# Stack Overflow Question 79608402 — Answers

- Question ID: 79608402
- Question title: Tailwind snap-mandatory not working in Nextjs project
- Question URL: https://stackoverflow.com/questions/79608402/tailwind-snap-mandatory-not-working-in-nextjs-project
- Question author: Clarence Lee
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79608689
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79608402/tailwind-snap-mandatory-not-working-in-nextjs-project/79608689#79608689
- Question author: Clarence Lee

### Answer Markdown

I tested it in a simpler reproduction using the Tailwind Playground:
* [TailwindCSS v4 Playground with `snap-mandatory`](https://play.tailwindcss.com/DmMVE8Zb23) - the issue is indeed reproducible. Let's check what's overriding the `snap-mandatory` property.

The issue is not present when I inspect the element that actually has the snap-mandatory class applied.
```html
<div class="relative flex w-full snap-x snap-mandatory gap-6 overflow-x-auto pb-14">
  ...
</div>
```
[![The issue is not present when I inspect the element that actually has the snap-mandatory class applied.][1]][1]

If I select an inner child element, the issue becomes noticeable.
[![If I select an inner child element, the issue becomes noticeable.][2]][2]

```css
@property --tw-scroll-snap-strictness {
  syntax: "*";
  inherits: false;
  initial-value: proximity;
}
```

This means that if you don't specify any other value for `--tw-scroll-snap-strictness`, the value `proximity` will automatically be applied.

And this is correct. The child elements should have a value of proximity.

The `--tw-scroll-snap-strictness` value is needed by the `.snap-x` class, so checking it in the child elements doesn't make sense.
```css
.snap-mandatory {
  --tw-scroll-snap-strictness: mandatory;
}
.snap-x {
  scroll-snap-type: x var(--tw-scroll-snap-strictness);
}
```

  [1]: https://i.sstatic.net/8Att9GTK.png
  [2]: https://i.sstatic.net/iV07827j.png
