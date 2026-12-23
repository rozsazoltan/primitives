# Stack Overflow Question 65112052

- Question ID: 65112052
- Title: I want to make my custom tailwind classes use media prefixes
- URL: https://stackoverflow.com/questions/65112052/i-want-to-make-my-custom-tailwind-classes-use-media-prefixes
- Question author: jesper
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am building a website with tailwind as a css framework, but I ran into the problem that when I try to use the media query prefixes of tailwind (sm:, lg:, etc.) this error is thrown:
>`@apply` cannot be used with `.sm\:` because `.sm\:` either cannot be found, or its actual definition includes a pseudo-selector like :hover, :active, etc. If you're sure that `.sm\:` exists, make sure that any `@import` statements are being properly processed *before* Tailwind CSS sees your CSS, as `@apply` can only be used for classes in the same CSS tree.
>
Can someone explain how one should use these prefixes with own custom classes?
Thank you for your help already! <3
