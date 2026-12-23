# Stack Overflow Question 79482198 — Answers

- Question ID: 79482198
- Question title: Shadcnui React Form with Zod: The error messages are not displaying correctly
- Question URL: https://stackoverflow.com/questions/79482198/shadcnui-react-form-with-zod-the-error-messages-are-not-displaying-correctly
- Question author: MrADOY
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79482789
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79482198/shadcnui-react-form-with-zod-the-error-messages-are-not-displaying-correctly/79482789#79482789
- Question author: MrADOY

### Answer Markdown

The `text-destructive` class would normally mean red as the default color for the error message. Without reproduction, I don't really understand why you have the `text-destructive-foreground` class added to the error message. Maybe: [`shadcn-ui/new-york-v4/ui/form.tsx` #L150](https://github.com/shadcn-ui/ui/blob/418b2d9e14f927c28ce00d092382511ac98122d2/apps/v4/registry/new-york-v4/ui/form.tsx#L150)

```css
.text-destructive {
  --tw-text-opacity: 1;
  color: hsl(var(--destructive) / var(--tw-text-opacity));
}
.text-destructive-foreground {
  --tw-text-opacity: 1;
  color: hsl(var(--destructive-foreground) / var(--tw-text-opacity));
}
```

However, you set the `--destructive-foreground` CSS variable to `hsl(0,0,98%)`, which is `#fafafa` (a shade of gray), causing the text color to appear gray.

I don't understand the background color; maybe you selected it with the cursor, which could be misleading.

So you need to change the value of `text-destructive-foreground` if the error message gets its text color from this class.

```css
:root {
  --destructive-foreground: hsl(0 62.8% 30.6%);
}
```

### Temporary Color Fix in FormMessage

Due to the class name change in [PR #6693 (form.tsx line 150)](https://github.com/shadcn-ui/ui/pull/6693/commits/074fe763400fef3ad72f49464e32f0ea017114da#diff-44ca96481f72c54fdcb8572de65214b09019cb0324bfbf60b968359b62983a9f) (what mentioned in [issue #6832](https://github.com/shadcn-ui/ui/issues/6832)), the FormMessage text color is now set by `text-destructive-foreground` instead of `text-destructive`. This is likely a bug and will probably be fixed. In the meantime, you can temporarily set the FormMessage text color to red like this:

```css
p[data-slot="form-message"].text-destructive-foreground {
  --destructive-foreground: hsl(0 62.8% 30.6%);
}
```

This way, in all other cases, `text-destructive-foreground` will remain the gray color you set (`hsl(0, 0%, 98%)`), while in FormMessage, it will appear red.
