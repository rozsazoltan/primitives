# Stack Overflow Question 79782347

- Question ID: 79782347
- Title: why hover:bg-${color}-500 as hover:bg-green-500
- URL: https://stackoverflow.com/questions/79782347/why-hoverbg-color-500-as-hoverbg-green-500
- Question author: Manas Kalamkar
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Trying create hovering effect for my div.
But the color i passed in prop is not working in tailwindcss except red, only red hover effect is seen.
code:`
import React from 'react';

const CardOfSkills = ({ name, color }) => {
    const hoverColor = `bg-${color}-500`;
    console.log(hoverColor);
  return (
    <div
      className={`bg-[var(--green)] border px-6 py-4 rounded text-xl font-bold hover:${hoverColor}`}
    >
      {name}
    </div>
  );
}

export default CardOfSkills;
`
