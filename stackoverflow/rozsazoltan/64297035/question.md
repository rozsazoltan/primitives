# Stack Overflow Question 64297035

- Question ID: 64297035
- Title: Tailwind CSS IntelliSense for VS Code gives me suggestions from another project
- URL: https://stackoverflow.com/questions/64297035/tailwind-css-intellisense-for-vs-code-gives-me-suggestions-from-another-project
- Question author: ajohnson10209
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have two different projects, each in a separate folder and each with its own `tailwind.config.js` file.

When I work on the second project, the Tailwind CSS IntelliSense extension still gives me suggestions from the first project. For example, when I type a color class, it suggests colors from Project A instead of Project B.

My directory structure looks like this:

```none
projects/
├── project-a/
│   └── tailwind.config.js
└── project-b/
    └── tailwind.config.js
````

How can I make Tailwind CSS IntelliSense use the correct config file for the currently opened project?
