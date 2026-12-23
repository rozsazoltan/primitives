# Stack Overflow Question 79693459 — Answers

- Question ID: 79693459
- Question title: How to set border radius globally in Hero UI?
- Question URL: https://stackoverflow.com/questions/79693459/how-to-set-border-radius-globally-in-hero-ui
- Question author: t97
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79828712
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79693459/how-to-set-border-radius-globally-in-hero-ui/79828712#79828712
- Question author: t97

### Answer Markdown

Let's take, for example, the `Modal` component API - according to this, the Modal's radius is `lg` by default and cannot be overridden from the configuration (just on component with `radius` attribute).

* https://www.heroui.com/docs/components/modal#api

Except if I make the `lg` value equal to `md` in the settings.

But, for example, if you take the `Button Group` component API as a reference, you can see that the default value is not default, nor `lg`, but `xl`. So it's completely different from the `Modal`.

* https://www.heroui.com/docs/components/button#button-group-props

Except if I make the `xl` value equal to `md` in the settings.

**Conclusion**: In order for every component to take the `md` value regardless of its current radius, without having to declare it on the component, you would need to convert all values - `sm`, `md`, `lg`, `xl` - to the same size radius. However, in that case, all your radius would be identical, and you would need to introduce new specially named values for your own `sm`, `lg`, `xl` sizes.
