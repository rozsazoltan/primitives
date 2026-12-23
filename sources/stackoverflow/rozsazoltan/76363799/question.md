# Stack Overflow Question 76363799

- Question ID: 76363799
- Title: Can I apply multiple classes to children at once in TailwindCSS
- URL: https://stackoverflow.com/questions/76363799/can-i-apply-multiple-classes-to-children-at-once-in-tailwindcss
- Question author: ok i
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm not sure if there is an option to declare multiple classes under a shared variant. I tried using a comma, but it didn't work.

```
<div className="[&>button]:text-white,px-6 flex gap-2">
  <button>Right</button>
  <button>Left</button>
  <button>Circle</button>
  <button>Square</button>
  <button>Stop</button>
</div>
```

I was wondering if there is a way in Tailwind to apply multiple classes to all the buttons at once, in one line, in React?

So all the buttons can have the classes `text-white px-6`, and also apply the parent div its own classes `flex gap-2`.

Rather than typing `[&>button]:text-white [&>button]:px-6`.
