# Stack Overflow Question 79830580

- Question ID: 79830580
- Title: Manual dark mode toggle, but by default it should follow the system scheme
- URL: https://stackoverflow.com/questions/79830580/manual-dark-mode-toggle-but-by-default-it-should-follow-the-system-scheme
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

So the documentation suggests that if I want a manual toggle, I should write it like this:

> If you want your dark theme to be driven by a CSS selector instead of the `prefers-color-scheme` media query, override the `dark` variant to use your custom selector:
> ```css
> @custom-variant dark (&:where(.dark, .dark *));
> ```

In that case, dark mode would only be active when `.dark` is added. If I follow this approach, I would need to use JS to check and decide whether dark mode should be enabled by default.

I’m looking for a solution where I can control this automatically with `.system`, `.light`, and `.dark` classes. 

- With `.system`, it loads based on the system preference.  
- With `.light`, it loads the light theme.  
- With `.dark`, it loads the dark theme.  

At the same time, the `dark:` variant should work for both `.system` and `.dark`.
