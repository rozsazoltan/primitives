# Stack Overflow Question 79677732

- Question ID: 79677732
- Title: Installing the TailwindCSS Vite plugin with Vite 7 - peer vite@"^5.2.0 || ^6" from @tailwindcss/vite@4.1
- URL: https://stackoverflow.com/questions/79677732/installing-the-tailwindcss-vite-plugin-with-vite-7-peer-vite5-2-0-6-fr
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm following the Vite plugin documentation, but I'm running into an error because of the new Vite 7.

I'm creating a new project generated with the new 7.x latest version, then running it:

```none
npm install tailwindcss @tailwindcss/vite
```

```none
Found: vite@7.0.0
node_modules/vite
  dev vite@"^7.0.0" from the root project

Could not resolve dependency:
peer vite@"^5.2.0 || ^6" from @tailwindcss/vite@4.1.10
node_modules/@tailwindcss/vite
  @tailwindcss/vite@"*" from the root project
```

How can I still use it with Vite 7 and the `@tailwindcss/vite` plugin?
