# Stack Overflow Question 79521832

- Question ID: 79521832
- Title: How to Get TailwindCSS IntelliSense for twrnc in VSCode?
- URL: https://stackoverflow.com/questions/79521832/how-to-get-tailwindcss-intellisense-for-twrnc-in-vscode
- Question author: Shrabya
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've tried setting up TailwindCSS with NativeWind in my React Native project, but I wasn't able to get it working. On the other hand, I switched to using twrnc, which was super easy to set up and works great for styling.

However, I've been having trouble getting Tailwind-like IntelliSense (autocomplete and class suggestions) for twrnc in VS Code. I've tried installing the Tailwind CSS IntelliSense extension and making changes to my settings.json, but I'm still not getting the expected class suggestions or autocompletion when using `tw\...` in my code.

Has anyone else set up twrnc with IntelliSense support or found a workaround to enable class suggestions in VS Code? Would appreciate any insights or tips from experienced developers

File: settings.json
```json
{
  "tailwindCSS.includeLanguages": {
    "javascript": "html",
    "javascriptreact": "html"
  },
  "tailwindCSS.experimental.classRegex": [
    "tw`([^`]*)`",
    "tw\\(([^)]*)\\)"
  ]
}
```
