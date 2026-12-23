# Stack Overflow Question 76545363

- Question ID: 76545363
- Title: Baseline alignment of VTextField and VSelect
- URL: https://stackoverflow.com/questions/76545363/baseline-alignment-of-vtextfield-and-vselect
- Question author: Parakoos
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I often want to create small form with a text field or a select input followed by a button. But I am really struggling to get these things aligned, especially if there is a hint or error message that goes with the VSelect or VTextField.

The problem seem to be that VSelect and VTextField don't play nice with a baseline alignment. To demonstrate, see this code.

```html
<div style="display: flex; align-items: baseline; margin-block: 1em; outline: 1px solid green; gap: 10px">
  <div>Baseline</div>
  <v-text-field variant="outlined" label="Text Field" hint="some hint" persistent-hint />
  <v-select variant="outlined" label="Select" hide-details="auto" />
  <v-btn @click="pressButton">Add</v-btn>
</div>
```

[![Misaligned text and selects][1]][1]

I would expect the text of the button to align with the text in the text field. Am I misunderstanding baselines? Or, have I done something wrong with the CSS? Or, is this a bug or failing in Vuetify? I didn't want to open an issue when I don't quite understand if this is a bug or not, so asking here first.

  [1]: https://i.sstatic.net/42jRx.jpg
