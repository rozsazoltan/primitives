# Stack Overflow Question 64677873 — Answers

- Question ID: 64677873
- Question title: how to create a tailwindcss plugin for background with gradient?
- Question URL: https://stackoverflow.com/questions/64677873/how-to-create-a-tailwindcss-plugin-for-background-with-gradient
- Question author: Pranta
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79837167
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/64677873/how-to-create-a-tailwindcss-plugin-for-background-with-gradient/79837167#79837167
- Question author: Pranta

### Answer Markdown

### TailwindCSS v4 create new `bg-{image}/{opacity}` without plugin

> If you do want to use it, known CSS tricks can also be applied to extend the capabilities of `bg-*` utilities.
> 
> * [TailwindCSS v4 Playgroud for `bg-{image}/{opacity}` custom utility](https://play.tailwindcss.com/YzIqQf1ESz?size=1152x720)
> 
> ```css
> /* Extending bg-* with new rules:
>    - for colors, override the --tw-parent-bg-color variable with the color value so it can be used in child elements
>    - if a modifier exists and the value is not a concrete color name (99% of the time it could be an image), implement the CSS solution for combining a transparent color with an image
> */
> @utility bg-* {
>   --tw-parent-bg-color: --value(--color-*);
>   background-image: linear-gradient(
>     color-mix(in srgb, var(--tw-parent-bg-color) calc(100% - --modifier(integer) * 1%), transparent),
>     color-mix(in srgb, var(--tw-parent-bg-color) calc(100% - --modifier(integer) * 1%), transparent)
>   ), --value([*]);
>   @supports (color: color-mix(in lab, red, red)) {
>     background-image: linear-gradient(
>       color-mix(in oklab, var(--tw-parent-bg-color) calc(100% - --modifier(integer) * 1%), transparent),
>       color-mix(in oklab, var(--tw-parent-bg-color) calc(100% - --modifier(integer) * 1%), transparent)
>     ), --value([*]);
>   }
> }
> 
> /* Setting the variable via @property, which is supported by the Baseline 2023 browsers targeted by v4 */
> @property --tw-parent-bg-color {
>   syntax: "*";
>   inherits: true;
>   initial-value: #fff;
> }
> ```

Source: [`tailwindlabs/tailwindcss` discussion #3617](https://github.com/tailwindlabs/tailwindcss/discussions/3617#discussioncomment-15151646) - Setting Background Image Opacity
