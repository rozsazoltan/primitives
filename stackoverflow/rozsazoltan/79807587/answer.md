# Stack Overflow Question 79807587 — Answers

- Question ID: 79807587
- Question title: Is it possible to customize the speed of the Nuxt UI Marquee component?
- Question URL: https://stackoverflow.com/questions/79807587/is-it-possible-to-customize-the-speed-of-the-nuxt-ui-marquee-component
- Question author: m477h145h3rm53n
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79807600
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79807587/is-it-possible-to-customize-the-speed-of-the-nuxt-ui-marquee-component/79807600#79807600
- Question author: m477h145h3rm53n

### Answer Markdown

Yeah, with `--duration` variable. With an arbitrary class using TailwindCSS like this:

```html
<UMarquee
  :ui="{
    root: '[--duration:40s]'
  }"
>
  ...
</UMarquee>
```
