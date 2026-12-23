# Stack Overflow Question 79629929

- Question ID: 79629929
- Title: How can I a set different background colors for routes (without layout groups)?
- URL: https://stackoverflow.com/questions/79629929/how-can-i-a-set-different-background-colors-for-routes-without-layout-groups
- Question author: eivindml
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm building a Next.js application using the App Router, and I want to set different background colors for different routes. However, I want to do this in a clean and efficient way, and I have a few specific requirements:

### Requirements:

- Use a single shared *layout.tsx* file (i.e., without  any layout groups).
- Background color should be set on the `<body>` element.
- It should be applied server-side (i.e., without any client-side flickering or flashes).
- The pages should still be statically generated (so without any  use of cookies or headers).
- Bonus: I'd like to use [Tailwind CSS][1] classes if possible.

### What I've considered so far:

**❌ Option 1: Use layout groups**

This works, and is probably the "correct" way. But we can’t have a single shared root layout. This means that for each page transaction, we have to fetch components like footer and header again, even though 99% of the layout is the same, except for the body background color. This makes page transitions slower.

**❌ Option 2: Set body color client-side using `useEffect` and pathname**

This allows me to keep a single root *layout.tsx* file, but since the background color is set on the client, it causes a visible color change flash when navigating or refreshing. I'd prefer the color to be rendered server-side.

**❌ Option 3: Have each `page.tsx` import a route-specific `.css` file that sets the body color**

In theory, this should work, but in practice it causes issues. Likely due to CSS specificity problems during route transitions — previous styles linger, and the body doesn't consistently get the correct background color.

How can I set route-specific `<body>` background colors in a way that satisfies the above constraints?
Is there a way to achieve this using just a shared layout and static rendering?

  [1]: https://tailwindcss.com/
