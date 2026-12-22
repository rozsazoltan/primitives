# Stack Overflow Question 71648391

- Question ID: 71648391
- Title: duplicate "Unknown at rule @apply css(unknownAtRules)" errors in Vue.js project
- URL: https://stackoverflow.com/questions/71648391/duplicate-unknown-at-rule-apply-cssunknownatrules-errors-in-vue-js-project
- Question author: Muhammad Mahmoud
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm working on a project using `Vue.js` and `Tailwind CSS` and I get this error twice for the same line of code

    Unknown at rule @apply css(unknownAtRules)

[![VS Code Screenshote][1]][1]

when using the follwing style
 ```   
<style scoped>
      #home {
        @apply bg-accent-gradient;
      }
</style>
```
I found a soultion to add [PostCSS Language Support Extensions][2] and the following to my vscode settings
```
"css.lint.unknownAtRules": "ignore"
```
I added it but it removed one error only not both.


  [1]: https://i.sstatic.net/mMrpH.png
  [2]: https://marketplace.visualstudio.com/items?itemName=csstools.postcss
