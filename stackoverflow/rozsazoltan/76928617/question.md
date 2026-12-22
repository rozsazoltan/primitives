# Stack Overflow Question 76928617

- Question ID: 76928617
- Title: Github Pages only shows me a blank page
- URL: https://stackoverflow.com/questions/76928617/github-pages-only-shows-me-a-blank-page
- Question author: Alperen Karslı
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown


My repository: https://github.com/Alperenkarslix/website
My website: https://alperenkarslix.github.io/website/

I can not figure out why my `GitHub pages` can’t load any of my source files. The files I want to load are in the `src folder`. Everything works as it should on localhost. It only loads `index.html` which is a white blank screen, I don't have anything coded in this file. I’ve seen a few similar posts about this issue but have not found any solution.

I have installed the `gh-pages module` through `npm` and done “npm run deploy”; this created my `gh-pages branch.` I’ve updated my `package.json` with the needed information.

I hosted this website before on `Github Pages` at this domain with no issues. It appears that `Github pages` and the process has changed since then and I can’t get it to run now.

I added this code in `package.json:` 
```  
"homepage" : "https://alperenkarslix.github.io/",
"predeploy": "npm run build",
"deploy": "gh-pages -d build",
```
and I have a `gh-pages branch` in my repository
I use this command in terminal 
`npm run deploy`, which works and it say Published however I still can't see my pages. 
