# Stack Overflow Question 79426391 — Answers

- Question ID: 79426391
- Question title: Cannot build docker image (Angular 19) and Tailwind 4
- Question URL: https://stackoverflow.com/questions/79426391/cannot-build-docker-image-angular-19-and-tailwind-4
- Question author: Nhut Truong
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79426749
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79426391/cannot-build-docker-image-angular-19-and-tailwind-4/79426749#79426749
- Question author: Nhut Truong

### Answer Markdown

The key point is that starting from TailwindCSS v4, no preprocessor is needed anymore.

* [How to install TailwindCSS on Angular 19 that uses SCSS?](https://stackoverflow.com/a/79413059/15167500) - StackOverflow
* [`tailwindlabs/tailwindcss` #15716 by RobinMalfait:<br>Migration tool doesn't recognize .scss files](https://github.com/tailwindlabs/tailwindcss/issues/15716#issuecomment-2619593290) - GitHub

Simply put, TailwindCSS v4 removes the need for Sass and other preprocessors. The TailwindCSS v4 ecosystem can independently provide the functionality that these preprocessors offered.
