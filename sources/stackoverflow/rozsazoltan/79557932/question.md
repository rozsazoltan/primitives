# Stack Overflow Question 79557932

- Question ID: 79557932
- Title: Tailwind CSS V4.1 having issue with VS code auto-complete suggestion for my Vite React project
- URL: https://stackoverflow.com/questions/79557932/tailwind-css-v4-1-having-issue-with-vs-code-auto-complete-suggestion-for-my-vite
- Question author: saugat karki
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

As soon I installed the newer version of TailwindCSS V4.1 the autocomplete suggestion from Tailwind CSS IntelliSense donot work. So far I have tried the following troubleshooting methods:

 1. Adding experimental config on settings.json `"tailwindCSS.experimental.configFile": "src/index.css"`
 2. Adding old style empty tailwind.config.js file at the root folder.
 3. Tried disabling and enabling the Tailwind CSS IntelliSense.
 4. Adding space before each tailwind ClassName, for e.g `" text-red-500"`

All of the methods above had been done in isolation from each other, after each method the VS code has been restarted to test the implementation. The editor.quickSuggestions for the Strings is also turned on. I have made sure that there is no file from tailwind is being excluded in VS Code. 
