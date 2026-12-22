# Stack Overflow Question 79644587 — Answers

- Question ID: 79644587
- Question title: How to change the breakpoint at which changelist table becomes stacked?
- Question URL: https://stackoverflow.com/questions/79644587/how-to-change-the-breakpoint-at-which-changelist-table-becomes-stacked
- Question author: Арслан Ниязгулов
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79644980
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79644587/how-to-change-the-breakpoint-at-which-changelist-table-becomes-stacked/79644980#79644980
- Question author: Арслан Ниязгулов

### Answer Markdown

The Unfold table component contains hardcoded classes, so the breakpoint is fixed at lg. You have two options.

* [./components/table.html L12](https://github.com/unfoldadmin/django-unfold/blob/9653b56c68c98d3b0860a07fb422f00dea21f34d/src/unfold/templates/unfold/components/table.html#L12) - GitHub

First, you can redefine the lg breakpoint in Tailwind CSS. However, this will affect the appearance across the entire project, not just the table component.

* [How to add and use custom breakpoint TailwindCSS v4](https://stackoverflow.com/a/79605889/15167500) - StackOverflow
* [Using custom breakpoints](https://tailwindcss.com/docs/responsive-design#using-custom-breakpoints) - TailwindCSS v4 Docs

```css
@import "tailwindcss";

@theme {
  /* You can set a fixed value or use the value of another breakpoint. */
  --breakpoint-lg: theme(--breakpoint-md);
}
```

**Note**: _It's important to note that by default, breakpoints are defined in rem units. If you want to deviate from this, follow the other referenced answer._

Second, you can try to change the breakpoint behavior specifically within the table component only.

* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/q/79441698/15167500) - StackOverflow
* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive) - TailwindCSS v4 Docs

```css
@import "tailwindcss";

@layer base {
  div[data-simplebar] > table.lg\:table {
    /* Set display: table at the new breakpoint */
    @variant xl {
      display: table;
    }

    /* This is only necessary if you need to set a larger breakpoint (in the case of a smaller one, it may still remain valid) */
    @variant lg {
      display: revert; /* Revert changes only in the Unfold table */ 
    }
  }
}
```

Or:

```css
@import "tailwindcss";

@layer base {
  div[data-simplebar] > table.lg\:table {
    /* Set display: table at the new breakpoint */
    @variant md {
      display: table;
    }
  }
}
```
