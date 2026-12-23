# Stack Overflow Question 76521268 — Answers

- Question ID: 76521268
- Question title: How to ignore a child's width in a flex item
- Question URL: https://stackoverflow.com/questions/76521268/how-to-ignore-a-childs-width-in-a-flex-item
- Question author: Boris K
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76521790
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76521268/how-to-ignore-a-childs-width-in-a-flex-item/76521790#76521790
- Question author: Boris K

### Answer Markdown

### Solution

**Use `flex-basis`.** The `flex-basis` should be set on the longer element - if I want to explain it very simply, it's similar to `max-width` but specific to `flex`.

**The `flex-basis` property determines the initial size of a flex item before the remaining space is distributed by the system during layout.**

For example, **if we set the `flex-basis` property of a flex item to `200px`, it means that the item's initial size will be 200 pixels** (regardless of its content or the size of other elements). Then, along with the other flexible items and the available space, the Flexbox model automatically distributes the appropriate space among the content items in the proper proportions.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-html -->

    <!-- Solution -->

    <h3>With Too Large Element - Use "flex-basis"</h3>
    <div style="display: flex; background: black; max-width: 600px;">
      <!-- First Column -->
      <div style="background: yellow;">
        AAA AAA AAA AAA AAA AAA
      </div>
      <!-- Second Column -->
      <div style="min-width: 0; flex-basis: 100%;"> <!-- Use "flex-basis: 100%" on too width element -->
        <!-- Cyan -->
        <div style="background: cyan;">
          BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB
        </div>
        <!-- Magenta (too large) -->
        <div style="background: magenta; overflow-x:auto; width: 100%; min-width: 0;">
          <div style="width: 3000px;"> 
            CCC CCC
          </div>
        </div>
        <!-- Green -->
        <div style="background: green">
          DDD DD DDDDDD D
        </div>
      </div>
    </div>


    <!-- To Compare -->

    <h3>Original (Without Too Large Element)</h3>
    <div style="display: flex; background: black; max-width: 600px;">
      <!-- First Column -->
      <div style="background: yellow;">
        AAA AAA AAA AAA AAA AAA
      </div>
      <!-- Second Column -->
      <div style="min-width: 0; flex-basis: 100%;">
        <!-- Cyan -->
        <div style="background: cyan;">
          BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB
        </div>
        <!-- Green -->
        <div style="background: green">
          DDD DD DDDDDD D
        </div>
      </div>
    </div>


    <!-- To Compare -->

    <h3>Original (With Too Large Element)</h3>
    <div style="display: flex; background: black; max-width: 600px;">
      <!-- First Column -->
      <div style="background: yellow;">
        AAA AAA AAA AAA AAA AAA
      </div>
      <!-- Second Column -->
      <div style="min-width: 0;">
        <!-- Cyan -->
        <div style="background: cyan;">
          BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB BBB
        </div>
        <!-- Magenta (too large) -->
        <div style="background: magenta; overflow-x:auto; width: 100%; min-width: 0;">
          <div style="width: 3000px;"> 
            CCC CCC
          </div>
        </div>
        <!-- Green -->
        <div style="background: green">
          DDD DD DDDDDD D
        </div>
      </div>
    </div>

<!-- end snippet -->
