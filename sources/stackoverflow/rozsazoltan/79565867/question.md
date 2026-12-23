# Stack Overflow Question 79565867

- Question ID: 79565867
- Title: Could not resolve vite@"^4.0.0 || ^5.0.0" from @vitejs/plugin-vue@4.6.2 - How can install Vite ^6.2.4 from the root project?
- URL: https://stackoverflow.com/questions/79565867/could-not-resolve-vite4-0-0-5-0-0-from-vitejs-plugin-vue4-6-2-how-ca
- Question author: Accedix
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I need help with this error. I could not do `npm install`, this error keeps popping up.

```
PS C:\path\to\project> npm install

code ERESOLVE
ERESOLVE unable to resolve dependency tree

While resolving: undefined@undefined
Found: vite@6.2.5
node_modules/vite
  dev vite@"^6.2.4" from the root project

Could not resolve dependency:
peer vite@"^4.0.0 || ^5.0.0" from @vitejs/plugin-vue@4.6.2
node_modules/@vitejs/plugin-vue
  dev @vitejs/plugin-vue@"^4.5.0" from the root project

Fix the upstream dependency conflict, or retry
this command with -- force or -- legacy-peer-deps
to accept an incorrect (and potentially broken) dependency resolution.
```
* [error npm install][1]

  [1]: https://i.sstatic.net/FymMJfxV.png

Do I need to install another version of Node.js/NPM? What should I do to fix this?
