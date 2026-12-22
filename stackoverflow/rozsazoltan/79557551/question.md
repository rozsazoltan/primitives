# Stack Overflow Question 79557551

- Question ID: 79557551
- Title: How to configure Tailwind CLI in my project
- URL: https://stackoverflow.com/questions/79557551/how-to-configure-tailwind-cli-in-my-project
- Question author: Queen Lisa
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have been trying to add Tailwind to my project. I am using Tailwind CLI, it seems futile, kindly check what I have done wrong.

I followed the documentation:
* [Get started with Tailwind CSS and Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli)

```none
npm install tailwindcss @tailwindcss/cli

npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch

* tailwindcss v4.1.3

Done in 244ms
Done in 8ms
Done in 48ms
```


**input.css**
```css
@import "tailwindcss";
@tailwind base;        /* Warning: Unknown at rule @tailwind */
@tailwind components;  /* Warning: Unknown at rule @tailwind */
@tailwind utilities;   /* Warning: Unknown at rule @tailwind */
```

![my directory][3]

  [3]: https://i.sstatic.net/VC6sEIst.png
