# Stack Overflow Question 79409546

- Question ID: 79409546
- Title: How to show the date picker if I click the parent div after explictly hiding the date type input in React?
- URL: https://stackoverflow.com/questions/79409546/how-to-show-the-date-picker-if-i-click-the-parent-div-after-explictly-hiding-the
- Question author: Gukkey
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

So, I am trying to create a component that will show your typical date picker if an user clicks anywhere in the parent div. But I don't want to show the date type input. 

```
<div className="flex flex-row gap-3">
    <div className="p-3 ... rounded bg-white cursor-pointer">
        <p className="font-normal text-sm ...">{date}</p>
        <input type="date" className="hidden" />
    </div>
    <div>{...}</div>
</div>
```
