# Stack Overflow Question 79310629

- Question ID: 79310629
- Title: Recreating CSS "not" using Tailwind
- URL: https://stackoverflow.com/questions/79310629/recreating-css-not-using-tailwind
- Question author: Joshua Bunzel
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm having some difficult recreating using Tailwind some CSS I found online.

The full implementation is demoed in this code snippet: https://codepen.io/kkellydesign/pen/WNKBdqL

HTML:

    <div>
      <div>
        <div></div>  
      </div>
    </div>

CSS:

    div{max-width: 300px;max-height: 200px; background: red; padding: 40px;}
    div div {background: purple}
    div div div { background: pink}
    
    div:not(:has(div:hover)):hover {
    outline: 5px solid black;
    }

The specific part I'm having trouble recreating using Tailwind is

    div:not(:has(div:hover)):hover

Any help is greatly appreciated!
