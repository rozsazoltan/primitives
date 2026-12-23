# Stack Overflow Question 79627655

- Question ID: 79627655
- Title: Tailwind CSS grid-cols-auto not working (following YouTube tutorial)
- URL: https://stackoverflow.com/questions/79627655/tailwind-css-grid-cols-auto-not-working-following-youtube-tutorial
- Question author: Russelle Emmanuel Dumapal
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I need some help. I’m following this Tailwind CSS tutorial on YouTube:  
https://www.youtube.com/watch?v=zJOj4ZC_Yrw  
I’m currently stuck around the **1 hour and 57 minute mark**.

I tried adding a custom grid column configuration in my `tailwind.config.js` file, like this:

    tailwind.config = {
      theme: {
        gridTemplateColumns: {
          'auto': 'repeat(auto-fill, minmax(200px, 1fr))',
        },
      }
    }

Then in my HTML, I use:

    <div class="grid grid-cols-auto">...</div>

But it doesn’t seem to work — the custom class `grid-cols-auto` is not being applied.

---

### What I’ve checked so far:
- I’m running Tailwind locally (no hosting yet).
- Tailwind is installed via npm.
- My custom config doesn’t throw any errors, but the style doesn’t apply.
- The compiled CSS is being linked correctly in my HTML.

---

### What am I doing wrong?

Do I need to extend the config differently or modify the content path?

Any help would be appreciated — thank you!
