# Stack Overflow Question 79738111 — Answers

- Question ID: 79738111
- Question title: WARNING: Deprecation [plugin angular-sass] src/theme/global.scss
- Question URL: https://stackoverflow.com/questions/79738111/warning-deprecation-plugin-angular-sass-src-theme-global-scss
- Question author: Sampath
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79738117
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79738111/warning-deprecation-plugin-angular-sass-src-theme-global-scss/79738117#79738117
- Question author: Sampath

### Answer Markdown

> Sass @import rules are deprecated and will be removed in Dart Sass 3.0.0.

* [Breaking Change: @import and global built-in functions](https://sass-lang.com/documentation/breaking-changes/import/) - sass-lang.com

You're getting this error message because the `@import` rule in Sass is deprecated. The Sass introduced the module system (`@use` and `@forward`), which is a more modern and secure solution, and for this reason the old `@import` is being phased out.

These are only warnings for now, but in Dart Sass 3.0.0 they will be completely removed, so in the future they will throw an error.

Previously, you didn't encounter these warnings because earlier versions of Angular required older versions of Sass.

### [`@use`](https://sass-lang.com/documentation/at-rules/use/)

> The `@use` rule loads mixins, functions, and variables from other Sass stylesheets, and combines CSS from multiple stylesheets together. Stylesheets loaded by `@use` are called "modules". Sass also provides built-in modules full of useful functions.

### [`@forward`](https://sass-lang.com/documentation/at-rules/forward/)

> The `@forward` rule loads a Sass stylesheet and makes its mixins, functions, and variables available when your stylesheet is loaded with the `@use` rule. It makes it possible to organize Sass libraries across many files, while allowing their users to load a single entrypoint file.

Related:
* [What are the differences between `@use` and `@forward` in SASS?](https://stackoverflow.com/a/73354046/15167500)
* [What's the difference between `@import` and `@use` SCSS rules?](https://stackoverflow.com/a/62757625/15167500)
