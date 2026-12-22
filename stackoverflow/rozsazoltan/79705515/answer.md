# Stack Overflow Question 79705515 — Answers

- Question ID: 79705515
- Question title: In CSS, is it possible to make elements shrink by given order
- Question URL: https://stackoverflow.com/questions/79705515/in-css-is-it-possible-to-make-elements-shrink-by-given-order
- Question author: TSR
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79705863
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79705515/in-css-is-it-possible-to-make-elements-shrink-by-given-order/79705863#79705863
- Question author: TSR

### Answer Markdown

Just allow any element to have a `min-width` of `0px`. That way, it will shrink sooner on the page.
* https://play.tailwindcss.com/xNNWn19XoE?size=442x720

```html
<div class="flex flex-shrink-0 items-center gap-2 p-4">
 <button class="flex-shrink-0 rounded-full p-2 transition-colors hover:bg-white/10" title="Menu">
   <div class="w-4 h-4 bg-red-500 rounded"></div>
 </button>
 
 <div class="group relative max-w-[calc(100%-110px)]">
   ...
 </div>
 
 <!-- here: min-w-0 -->
 <div class="ml-auto flex flex-shrink-999 items-center gap-2 min-w-0">
   ...
 </div>
</div>
```

|Before|After with `min-w-0`|
|---|---|
|[![without min-w-0][1]][1]|[![with min-w-0][2]][2]|


  [1]: https://i.sstatic.net/Hgh5clOy.gif
  [2]: https://i.sstatic.net/26xFZ3rM.gif
