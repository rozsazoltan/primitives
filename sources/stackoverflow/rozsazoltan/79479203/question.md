# Stack Overflow Question 79479203

- Question ID: 79479203
- Title: change color / transpanency of spinor of <input type="number">
- URL: https://stackoverflow.com/questions/79479203/change-color-transpanency-of-spinor-of-input-type-number
- Question author: Akut Luna
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have an input field for a number and when hovering over it, it shows those arrows with whome one can change the value by one. I want to adjust them to fit my color shema. I'd like to change the color of the arrows if possible, but for now it would be enought if I could just make the background transparent. And I mean the white background ONLY. I know how to make the arrows transparent but that is not what I want.

[![enter image description here][1]][1]

For a scrollbar I manged it 
```
/* ----- scrollbar ----- */
#message-input, .edit-input, #messages {
    scrollbar-color: #e4a9c4 transparent;
}
```
for the number input I tried this but it does not work
```
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
    color: #e4a9c4 transparent;
}
```

[![enter image description here][2]][2]


  [1]: https://i.sstatic.net/517tmgmH.png
  [2]: https://i.sstatic.net/gZO6v3Iz.png
