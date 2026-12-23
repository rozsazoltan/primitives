# Stack Overflow Question 79716345 — Answers

- Question ID: 79716345
- Question title: How to add custom color for theming in Nuxt UI?
- Question URL: https://stackoverflow.com/questions/79716345/how-to-add-custom-color-for-theming-in-nuxt-ui
- Question author: DazzRune
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79716389
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79716345/how-to-add-custom-color-for-theming-in-nuxt-ui/79716389#79716389
- Question author: DazzRune

### Answer Markdown

It seems this is a known issue.

* https://github.com/nuxt/ui/issues/2318
* https://github.com/nuxt/ui/issues/2318

> Then I understood but I am confused because I got error:
> > Type '"black"' is not assignable to type 'Color | undefined'. ts(2322)


As a temporary workaround, the following solution is recommended:

```js
export default defineConfig({
  plugins: [
    vue(),
    ui({
      ui: {
        colors: {
          tertiary: 'indigo' as any
        }
      }
    })
  }
})
```
