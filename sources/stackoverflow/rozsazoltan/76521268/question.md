# Stack Overflow Question 76521268

- Question ID: 76521268
- Title: How to ignore a child's width in a flex item
- URL: https://stackoverflow.com/questions/76521268/how-to-ignore-a-childs-width-in-a-flex-item
- Question author: Boris K
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Please check out the following code:

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-html -->

    <div style="display: flex; background: black; max-width: 600px;">
      <div style="background: yellow">AAA AAA AAA AAA AAA AAA</div>
      <div style="min-width: 0;">
        <div style="background: cyan">BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB</div>
        <div style="background: magenta; overflow-x:auto; width:100%; min-width: 0;">
          <div style="width:3000px"> 
            CCC CCC
          </div>
        </div>
        <div style="background: green">DDD DD DDDDDD D</div>
      </div>
    </div>

<!-- end snippet -->

I have a parent flex divided in 2 columns.

In the right column, one of the elements (the magenta one) is very large, but that's OK with me, I'd like to keep the scroll behavior.

However, because the magenta element is very wide, the yellow element shrinks, which bothers me.

I would like the proportions between the left and the right columns to be **exactly** the same as in this snippet:

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-html -->

    <div style="display: flex; background: black; max-width: 600px;">
      <div style="background: yellow">AAA AAA AAA AAA AAA</div>
      <div style="min-width: 0;">
        <div style="background: cyan">BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB</div>
        <div style="background: green">DDD DD DDDDDD D</div>
      </div>
    </div>

<!-- end snippet -->

How can I proceed to "ignore" the magenta element's width, so the size of the yellow column doesn't change?

NB: **I don't want to use fixed widths**! I want my columns to share the available space depending on what they contain (only the magenta element should be ignored)

Thanks
