# Stack Overflow Question 79666425

- Question ID: 79666425
- Title: twMerge creating conflict between custom size/width and color classes
- URL: https://stackoverflow.com/questions/79666425/twmerge-creating-conflict-between-custom-size-width-and-color-classes
- Question author: TBH.
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have defined custom classes in TailwindCSS v4

```
"border-x-xs border-border"
```

where as `border-x-xs` is for border width and `border-border` is for color.

When I use `cn()` function `twMerge` is creating conflict betweeen both and is keeping only one class that the one used at last that is if I use. 

`"border-x-xs border-border"` but there's no conflict if I write `"border-border border-x-xs"`

How do I know it's a conflict? because the `border-x-xs` is not there in the browser console.

```json
borderColor: ["foreground", "foreground-muted", "border"],
borderWidth: ["x-xs","x-sm","x-md","x-lg","x-xl","x-2xl","x-3xl","x-4xl","x-5xl",],
borderRadius: ["x-sm", "x-md", "x-lg"],
```

I also added these in theme in `extendTailwindMerge` but it didn't work? What could be the issue here? Remember I'm using TailwindCSS v4.


Edit:
```
/* SPACING */
--spacing-x-xs: var(--xs);
--spacing-x-sm: var(--sm);
--spacing-x-md: var(--md);
--spacing-x-lg: var(--lg);
--spacing-x-xl: var(--xl);
--spacing-x-2xl: var(--2xl);
--spacing-x-3xl: var(--3xl);
--spacing-x-4xl: var(--4xl);
--spacing-x-5xl: var(--5xl);
/* BORDER WIDTH */
--border-width-x-xs: var(--xs); /* 2px */

/* BORDER COLOR */
--border-color-accent-primary: hsl(var(--accent-primary)); /* 2px */
```
This is my tailwind configuration for spacing and border
(where x- is to show that it's a custom value which i just realized could be falsely interpreted as values for x axis)
