# Stack Overflow Question 76921595

- Question ID: 76921595
- Title: how can I move a div when hovering an other div in CSS?
- URL: https://stackoverflow.com/questions/76921595/how-can-i-move-a-div-when-hovering-an-other-div-in-css
- Question author: 1ups_
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'd like my div to move when hovering an existing div.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .divToMove {
      transform: translateY(-100%);
    }

    @keyframes slideIn {
      from {
        transform: translateY(-100%);
      }
      to {
        transform: translateY(-35%);
      }
    }

    .divToHover:hover .divToMove {
      animation: slideIn 0.5s forwards;
    }

<!-- language: lang-html -->

    <div class="container">
      <!-- Hover -->
      <div class="divToHover">
        Hover me!
      </div>
      <!-- Moved -->
      <div class="divToMove">
        Moving Div
      </div>
    </div>

<!-- end snippet -->

The div is "stuck" where it originally was placed, I'd like it to transition from `-100%` in `Y` to `-35`.
