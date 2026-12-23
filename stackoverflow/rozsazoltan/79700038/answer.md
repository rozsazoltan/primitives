# Stack Overflow Question 79700038 — Answers

- Question ID: 79700038
- Question title: translate-y-full makes a slide up animation completely stop working?
- Question URL: https://stackoverflow.com/questions/79700038/translate-y-full-makes-a-slide-up-animation-completely-stop-working
- Question author: iforkpeopleshardwork
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79700069
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79700038/translate-y-full-makes-a-slide-up-animation-completely-stop-working/79700069#79700069
- Question author: iforkpeopleshardwork

### Answer Markdown

### Solution

The component first shows up in `translateY(0)` position. Later, the `animate-slide-up` class is added when `inView` becomes `true`. This creates a _flicker_, because the element is already visible, then it suddenly jumps down when the animation starts from `translateY(100%)`, and finally it moves back up to `translateY(0)`.

To avoid the _flickering_, the most important thing is that the component's initial state should already be `translateY(100%)`, and it shouldn't suddenly change when the animation starts.

```js
if (animate) {
  animation += gradual ? "animate-slide-up-gradual" : "animate-slide-up";
} else {
  animation = "translate-y-full"; /* set translate-y to 100% by default without animation classes */
}
```

### Response for Trying #1 (with another recommended Solution)

> adding `translate-y-full` to the Text's Component component by default

If you add it directly to the `Text` component without using an if condition, the styles will unfortunately conflict, and `.translate-y-full` might apply a stronger rule that overrides the animation.

The strength of CSS classes is not determined by the order in which they appear inside `class="..."`, but by their CSS specificity and the layer they belong to. In TailwindCSS, all utility classes are placed in the utilities layer, which is the strongest layer, but within it, all utilities have equal strength. You can read more about this in this question:

* [Why doesn't dynamic Tailwind class override static class in my element?](https://stackoverflow.com/a/79605308/15167500) - StackOverflow
* [Tailwind CSS, class precedence is not respected](https://stackoverflow.com/a/79641701/15167500) - StackOverflow

So you can use the !important modifier, which:

```html
For TailwindCSS v4
<Text class="animate-slide-up! translate-y-full">

For TailwindCSS v3
<Text class="!animate-slide-up translate-y-full">
```

Or you can manually increase the specificity of the given class - to fully understand this solution, it's helpful to know how CSS specificity is calculated for each declaration -:

```html
<Text class="[&]:animate-slide-up translate-y-full">
```

**Important Note**: Actually, the proper declaration is the correct (and recommended) solution.

But these only work as expected if you declare the animations using the TailwindCSS utility system; otherwise, they will fail similarly to the other attempt (see below).

* [Customizing your theme in TailwindCSS v4](https://tailwindcss.com/docs/animation#customizing-your-theme) - TailwindCSS v4 Docs

```css
@theme {
  --animate-slide-up: slide-up 0.5s cubic-bezier(0.3, 0, 0.05, 1) 0.2s both;
  --animate-slide-up-gradual: slide-up 0.75s cubic-bezier(0.15, 0, 0.05, 1) 0.2s both;

  @keyframes slide-up {
    from {
      transform: translateY(100%);
    }

    to {
      transform: translateY(0);
    }
  }
}
```

With proper declaration, TailwindCSS places animations at the end of the utilities layer, so due to the order of definition, the animation automatically overrides the `translate-y-*` classes as well.

```html
Working as expected without any modifier
<Text class="animate-slide-up translate-y-full">
```

### Response for Trying #2

> adding `!important` to the animate classes' transforms

Although I'm generally against using `!important`, in this case, you need to apply it directly to the transform property for it to work as expected.

```css
.animate-slide-up {
  animation: slide-up 0.5s cubic-bezier(0.3, 0, 0.05, 1) 0.2s both;
}

.animate-slide-up-gradual {
  animation: slide-up 0.75s cubic-bezier(0.15, 0, 0.05, 1) 0.2s both;
}

@keyframes slide-up {
  from {
    transform: translateY(100%);
  }

  to {
    transform: translateY(0) !important;
  }
}
```

Although this doesn't solve the initial _flickering_ either.
