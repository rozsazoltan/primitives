# Stack Overflow Question 79540647

- Question ID: 79540647
- Title: How to define custom colors and use them in dark, light mode without using :dark?
- URL: https://stackoverflow.com/questions/79540647/how-to-define-custom-colors-and-use-them-in-dark-light-mode-without-using-dark
- Question author: Mourya Pranay
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using **Tailwind CSS v4** and want to define **custom colors** that automatically switch between **light** and **dark** modes. Instead of using the `dark:` prefix for every class, I want to manage color changes through CSS variables in my React project.

Here’s what I’m trying to achieve:  
1. Define custom colors (e.g., `primary`, `baseColor`, `textColor`).  
2. Automatically switch these values based on light or dark mode.  
3. Avoid using `dark:` in every class for better maintainability.  

I’ve tried adding CSS variables via `:root` and the `dark` class but want to ensure I’m following best practices for Tailwind v4.  

How can I configure **tailwind.config.ts** and global CSS to achieve this?
