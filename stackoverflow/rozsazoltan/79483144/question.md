# Stack Overflow Question 79483144

- Question ID: 79483144
- Title: Page hot-update by Vite when send axios request and using @tailwindcss/vite plugin
- URL: https://stackoverflow.com/questions/79483144/page-hot-update-by-vite-when-send-axios-request-and-using-tailwindcss-vite-plug
- Question author: Dananime
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a project that uses Axios for data fetching. However, I noticed something strange:

- When I fetch data by clicking a button and my vite.config.js file contains `tailwind()` (@tailwindcss/vite plugin) in plugins, the browser refreshes automatically.

- When I **remove** the `tailwind()` (@tailwindcss/vite plugin) statements plugins, the fetch request works as expected without refreshing the page.

I've already tried using `event.preventDefault()`, but it didn't solve the issue.

Why does this happen, and how can I prevent the browser from refreshing while keeping Tailwind imported?

Any insights would be greatly appreciated!
