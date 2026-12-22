# Stack Overflow Question 79879525

- Question ID: 79879525
- Title: Installing the TailwindCSS Vite plugin with Vite 8 - peer vite@"^5.2.0 || ^6 || ^7" from @tailwindcss/vite@4.1
- URL: https://stackoverflow.com/questions/79879525/installing-the-tailwindcss-vite-plugin-with-vite-8-peer-vite5-2-0-6
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm following the Vite plugin documentation, but I'm running into an error because of the new Vite 8.

I'm creating a new project generated with the new 8.x version, then running it:

```none
npm install tailwindcss @tailwindcss/vite
```

```none
Found: vite@8.0.0
node_modules/vite
  dev vite@"^8.0.0" from the root project

Could not resolve dependency:
peer vite@"^5.2.0 || ^6 || ^7" from @tailwindcss/vite@4.1.18
node_modules/@tailwindcss/vite
  @tailwindcss/vite@"*" from the root project
```

How can I still use it with Vite 8 and the `@tailwindcss/vite` plugin?
