# Stack Overflow Question 79394208

- Question ID: 79394208
- Title: How to add tw- prefix to Tailwind CSS classes in a React Vite project with Tailwind CSS v4?
- URL: https://stackoverflow.com/questions/79394208/how-to-add-tw-prefix-to-tailwind-css-classes-in-a-react-vite-project-with-tailw
- Question author: Sonali
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I’m working on a React project using Vite and Tailwind CSS v4. I want to add the `tw-` prefix to all Tailwind CSS classes

I tried adding the following line to my `index.css` file:

```css
@import "tailwindcss" prefix(tw);
```

However, it doesn't work, and I am getting the following error:

> semi-colon expectedcss(css-semicolonexpected)

How can I correctly add the `tw-` prefix to all Tailwind classes in my setup? Is there a different way to achieve this in Tailwind CSS v4 since the `tailwind.config.js` file is no longer required? 
