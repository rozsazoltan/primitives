# Stack Overflow Question 76353036

- Question ID: 76353036
- Title: Trouble with Dynamic Color in Tailwind Component
- URL: https://stackoverflow.com/questions/76353036/trouble-with-dynamic-color-in-tailwind-component
- Question author: Wamz
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm having trouble understanding why the blue color is not working in my component. Could you please help me troubleshoot this issue on Stack Overflow? I have a Tag component that should apply different background and text colors based on the color prop provided. However, when I set the color prop to "blue", the expected blue color is not being applied to the component. I have tried various solutions, including dynamically constructing the class names and using the correct syntax for Tailwind CSS classes. However, I have been unsuccessful in resolving the issue. Any guidance or suggestions would be greatly appreciated. Thank you in advance for your assistance!

```js
import React from "react";

export default function Tag({ index, tag, color = "red" }) {
  return (
    <li
      key={index}
      className={`inline-flex items-center rounded-full px-3 py-2 text-xs font-bold uppercase bg-${color}-200 text-${color}-700`}
    >
      <a href={`/?=${tag.text.replace(/\s/g, "_").toLowerCase()}`}>
        {tag.text}
      </a>
    </li>
  );
}
```
