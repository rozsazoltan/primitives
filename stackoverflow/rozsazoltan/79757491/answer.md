# Stack Overflow Question 79757491 — Answers

- Question ID: 79757491
- Question title: nuxtjs button component has several size style with tailwindcss. cannot use different size in one place. all are getting the lagest button size
- Question URL: https://stackoverflow.com/questions/79757491/nuxtjs-button-component-has-several-size-style-with-tailwindcss-cannot-use-diff
- Question author: Gayashan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79757550
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79757491/nuxtjs-button-component-has-several-size-style-with-tailwindcss-cannot-use-diff/79757550#79757550
- Question author: Gayashan

### Answer Markdown

You pass a `size` attribute to the component, but inside the component you refer to the property as `sizes`.

Adjust the component or its usage according to the correct logic. I think `size` seems more logical, so I would rename `sizes` to `size`. It's important that the properties inside the component always match the attribute keys expected as input.
