# Stack Overflow Question 79854828

- Question ID: 79854828
- Title: CSS Grid/Flex Layout: Expandable stacked cards that should have specific height below fixed header with scrollable table content
- URL: https://stackoverflow.com/questions/79854828/css-grid-flex-layout-expandable-stacked-cards-that-should-have-specific-height
- Question author: Vasilije Bursac
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have three vertically stacked cards positioned below a fixed header.

**Requirements:**

- When collapsed, each card should take exactly one third of the visible area below the header.

- When a card is expanded, it should fill the entire visible area below the header (no inner scroll on the page).

- Multiple cards may be expanded at the same time; in that case, each expanded card should still take the full visible area below the header, stacked one after another, causing the page itself to scroll. When all cards are expanded, it would basically look like three "almost full-screen" cards one above another, so use could scroll to the bottom of the page in like three steps.

- Each card contains a table with an arbitrary number of rows. The table must be constrained by the card’s height so that extra rows scroll inside the card, without changing the card height.

- All paddings, margins, and gaps between cards should be respected.

**What I tried:**

- **Using flexbox:** The number of rows in the tables affected the card height. To constrain the table and card size, I had to set a maximum height on the card. However, it was inconvenient to calculate one-third of the available space below the header while accounting for paddings, margins, and gaps, unless I manually subtracted the header height and spacings from the viewport height. I’d prefer a more generic solution without hardcoding values for those.

- **Using CSS grid:** I achieved the desired behavior for collapsed cards, but expanding a card to fill the entire space below the header while pushing the other cards down became complicated.

It feels like this problem sits somewhere between a classical flex and grid implementation.

**Question:**

What would be the best practice approach to achieve this layout? Should I rely on explicit height calculations and subtraction, or is there a more generic and elegant solution?

Below is my code for the collapsed card scenario using grid.

```
<div class="grid max-h-screen grid-rows-[auto_1fr_auto] overflow-hidden">
  <!-- Navbar -->
  <div class="h-[65px] bg-black text-white">Navbar</div>

  <!-- Body -->
  <div class="grid min-h-0 grid-rows-[1fr_1fr_1fr] gap-4 overflow-hidden bg-pink-300 p-4">
    <!-- <div class="grid min-h-0 grid-rows-[minmax(200px,1fr)_minmax(200px,1fr)_minmax(200px,1fr)] gap-4 overflow-hidden bg-pink-300 p-4"> -->
    <!-- Card -->
    <div class="flex min-h-0 flex-col overflow-hidden bg-white">
      <div class="border-b p-2 font-semibold">Card 1</div>
      <div class="min-h-0 flex-1 overflow-auto p-2">
        <table class="w-full border-collapse">
          <tbody>
            <tr>
              <td class="border p-2">Row 1</td>
            </tr>
            <tr>
              <td class="border p-2">Row 2</td>
            </tr>
            <tr>
              <td class="border p-2">Row 3</td>
            </tr>
            <tr>
              <td class="border p-2">Row 4</td>
            </tr>
            <tr>
              <td class="border p-2">Row 5</td>
            </tr>
            <tr>
              <td class="border p-2">Row 6</td>
            </tr>
            <tr>
              <td class="border p-2">Row 7</td>
            </tr>
            <tr>
              <td class="border p-2">Row 8</td>
            </tr>
            <tr>
              <td class="border p-2">Row 9</td>
            </tr>
            <tr>
              <td class="border p-2">Row 10</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="flex min-h-0 flex-col overflow-hidden bg-white">
      <div class="border-b p-2 font-semibold">Card 2</div>
      <div class="min-h-0 flex-1 overflow-auto p-2">
        <table class="w-full border-collapse">
          <tbody>
            <tr>
              <td class="border p-2">Row 1</td>
            </tr>
            <tr>
              <td class="border p-2">Row 2</td>
            </tr>
            <tr>
              <td class="border p-2">Row 3</td>
            </tr>
            <tr>
              <td class="border p-2">Row 4</td>
            </tr>
            <tr>
              <td class="border p-2">Row 5</td>
            </tr>
            <tr>
              <td class="border p-2">Row 6</td>
            </tr>
            <tr>
              <td class="border p-2">Row 7</td>
            </tr>
            <tr>
              <td class="border p-2">Row 8</td>
            </tr>
            <tr>
              <td class="border p-2">Row 9</td>
            </tr>
            <tr>
              <td class="border p-2">Row 10</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="flex min-h-0 flex-col overflow-hidden bg-white">
      <div class="border-b p-2 font-semibold">Card 3</div>
      <div class="min-h-0 flex-1 overflow-auto p-2">
        <table class="w-full border-collapse">
          <tbody>
            <tr>
              <td class="border p-2">Row 1</td>
            </tr>
            <tr>
              <td class="border p-2">Row 2</td>
            </tr>
            <tr>
              <td class="border p-2">Row 3</td>
            </tr>
            <tr>
              <td class="border p-2">Row 4</td>
            </tr>
            <tr>
              <td class="border p-2">Row 5</td>
            </tr>
            <tr>
              <td class="border p-2">Row 6</td>
            </tr>
            <tr>
              <td class="border p-2">Row 7</td>
            </tr>
            <tr>
              <td class="border p-2">Row 8</td>
            </tr>
            <tr>
              <td class="border p-2">Row 9</td>
            </tr>
            <tr>
              <td class="border p-2">Row 10</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- Footer -->
  <div class="h-[65px] bg-black text-white">Footer</div>
</div>
```
