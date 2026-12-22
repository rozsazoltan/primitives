# Stack Overflow Question 67119992

- Question ID: 67119992
- Title: How to access all the direct children of a div in Tailwind CSS?
- URL: https://stackoverflow.com/questions/67119992/how-to-access-all-the-direct-children-of-a-div-in-tailwind-css
- Question author: Manoj Singh
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have this HTML:

```html
<div class="section">
   <div class="header">header</div>
   <div class="content">
      <div>sub contents 1</div>              
      <div>sub contents 2</div>
   </div>
</div>
```

I want to access the direct children of div with class "section" which would be divs with class: "header" and "content".

I know with CSS we can do: `div.section > div`

But how to do this using Tailwind CSS?
