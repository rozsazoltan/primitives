# Stack Overflow Question 79608402

- Question ID: 79608402
- Title: Tailwind snap-mandatory not working in Nextjs project
- URL: https://stackoverflow.com/questions/79608402/tailwind-snap-mandatory-not-working-in-nextjs-project
- Question author: Clarence Lee
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I built a simple photo gallery project and noticed that the snap function does not work. Initially thought somewhere along my imports, I might have overridden some variables.
When I rebuild a fresh nextjs project and tried to implement the snap function, it did not work either.

Checking upon the snap-mandatory key value pair is strike off. Couldn't find any solutions online.

[![Console strike off](https://i.sstatic.net/QStSIN1n.png)](https://i.sstatic.net/QStSIN1n.png)

I used pnpm create next-app and yes to all the options to create the project.

** EDIT: I found a solution which is to add snap-mandatory into the index.css used for styling.

[![snap mandatory in index.css][1]][1]


  [1]: https://i.sstatic.net/z1CypBh5.png
