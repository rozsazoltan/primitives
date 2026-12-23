# Stack Overflow Question 65784357

- Question ID: 65784357
- Title: TailwindCSS - Change Label When Radio Button Checked
- URL: https://stackoverflow.com/questions/65784357/tailwindcss-change-label-when-radio-button-checked
- Question author: wongx
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I see that the TailwindCSS `checked:` variant can be enabled to change the input element when checked, but how can I change the input's label when checked?

Here is the relevant Tailwind CSS [docs](https://tailwindcss.com/docs/hover-focus-and-other-states#active).

Sample code below. 

After enabling the variant in `tailwind.config.js`, putting `checked:bg-green-300` in the div or the label doesn't work. It only works in the input.
```html
<div>
  <label>
    <input checked type="radio" name="option1" id="option1" className="hidden" />
    <div>option1</div>
  </label>
  <label>
    <input checked type="radio" name="option2" id="option1" className="hidden" />
    <div>option2</div>
  </label>
</div>
```
