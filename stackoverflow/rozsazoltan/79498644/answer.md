# Stack Overflow Question 79498644 — Answers

- Question ID: 79498644
- Question title: TailwindCSS V4 in Angular 19 - Changes in CSS Not Reflecting Without Restarting ng serve
- Question URL: https://stackoverflow.com/questions/79498644/tailwindcss-v4-in-angular-19-changes-in-css-not-reflecting-without-restarting
- Question author: Anderson Rueda
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79498673
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79498644/tailwindcss-v4-in-angular-19-changes-in-css-not-reflecting-without-restarting/79498673#79498673
- Question author: Anderson Rueda

### Answer Markdown

After a quick search, it turns out that this bug was recently reported to Angular. It was just fixed a few hours ago, and you'll likely get the fix in the next Angular release:

* [`angular/angular-cli` issue #29789](https://github.com/angular/angular-cli/issues/29789) - 2025-03-10 (reported issue what mentioned in here)
* [`angular/angular-cli` PR #29792](https://github.com/angular/angular-cli/pull/29792) - 2025-03-10 (fix issue)
* [`angular/angular-cli` PR #29795](https://github.com/angular/angular-cli/pull/29795) - 2025-03-10 (fix issue)

Currently latest Angular release: [v19.2.1](https://www.npmjs.com/package/@angular/cli/v/19.2.1) - 2025-03-05 (5 days ago)

The issue is likely to be resolved starting from version v19.2.2. So, to properly use TailwindCSS v4, you will need at least version v19.2.2.

### Update

Issue closed as not planned in Angular. 

> It still doesn't work properly in a more complex real life Angular application with nested (mutually imported) CSS files.
> * Source: [angular/angular-cli#29789](https://github.com/angular/angular-cli/issues/29789#issuecomment-2724761152)

> Closing as there isn’t much we can do here.
> Tailwind is throwing an exception that causes the underlying PostCSS instance to crash and not return which files to watch.
> * Source: [angular/angular-cli#29789](https://github.com/angular/angular-cli/issues/29789#issuecomment-2740828520)
