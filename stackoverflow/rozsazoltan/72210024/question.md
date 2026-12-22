# Stack Overflow Question 72210024

- Question ID: 72210024
- Title: Tailwind CSS IntelliSense extension crashes with TypeError: Cannot read properties of undefined
- URL: https://stackoverflow.com/questions/72210024/tailwind-css-intellisense-extension-crashes-with-typeerror-cannot-read-properti
- Question author: Daza
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

So I had compiled my CSS to use TailwindCSS, have the config file for it. But the issues is that I IntelliSense isn't working and when found on the output, it's show this. I don't know what this mean and any solution to it:

```none
Found Tailwind CSS config file: /home/user/myproject/tailwind.config.js
Loaded postcss v8.4.13: /home/user/myproject/node_modules/postcss
Loaded tailwindcss v3.0.24: /home/user/myproject/node modules/tailwindcss

[Error 9:01:38 PM] Unhandled exception: Cannot read properties of undefined (reading 'map')
TypeError: Cannot read properties of undefined (reading 'map')
  at /home/user/.vscode/extensions/bradlc.vscode-tailwindcss-0.8.3/dist/tailwindServer.js:692:9122
  at Array.flatMap (<anonymous>)
  at Bj.updateCapabilities (/home/user/.vscode/extensions/bradlc.vscode-tailwindcss-0.8.3/dist/tailwindServer.js:692:9090)
  at /home/user/.vscode/extensions/bradlc.vscode-tailwindcss-0.8.3/dist/tailwindServer.js:692:8080
  at L (/home/user/.vscode/extensions/bradlc.vscode-tailwindcss-0.8.3/dist/tailwindServer.js:690:3439)
  at Object.<anonymous> (/home/user/.vscode/extensions/bradlc.vscode-tailwindcss-0.8.3/dist/tailwindServer. js:690:3511)
  at Generator.throw (<anonymous>)
  at s (/home/user/.vscode/extensions/bradlc.vscode-tailwindcss-0.8.3/dist/tailwindServer.js:1:1103)
  at processTicksAndRejections (node:internal/process/task_queues:96:5)
```

![The issue][1]


  [1]: https://i.sstatic.net/kBipY.png
