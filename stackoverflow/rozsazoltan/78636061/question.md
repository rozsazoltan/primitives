# Stack Overflow Question 78636061

- Question ID: 78636061
- Title: tailwind using in-between classes
- URL: https://stackoverflow.com/questions/78636061/tailwind-using-in-between-classes
- Question author: Sanath
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

When using tailwind (example, setting height as per documentation here - [DOCS][1]),

we have predefined values as such 

    h-40	height: 10rem; /* 160px */
    h-44	height: 11rem; /* 176px */


but the in between values in the range of 160px to 176px are not represented here. As we can see those 16 pixels can be devided in to blocks of 4px hence it **SHOULD** be

    h-40	height: 10rem;    /* 160px */
    h-41	height: 10.25rem; /* 164px */
    h-42	height: 10.50rem; /* 168px */
    h-43	height: 10.75rem; /* 172px */
    h-44	height: 11rem;    /* 176px */

but when I use those values (which are not documented, they **DON'T** work). The workaround is to use 

    h-[164px], h-[168px], h-[172px] 

Which is not ideal. Is there a way to use the undocumented tailwind classes such as 
h41, h-42, h43 without hardcoding pixel values?

  [1]: https://tailwindcss.com/docs/height
