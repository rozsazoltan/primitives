# Stack Overflow Question 79258405

- Question ID: 79258405
- Title: How do I resolve deleted Packagist package that was a dependency of a dependency?
- URL: https://stackoverflow.com/questions/79258405/how-do-i-resolve-deleted-packagist-package-that-was-a-dependency-of-a-dependency
- Question author: Coder1
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Our PHP application has a Packagist dependency `aaa/foo` defined in our composer.json file.

This package has a dependency of a deleted Packagist package, let's call it: `bbb/bar`.

This is breaking our `composer install`.

I have a copy of the deleted package (`bbb/bar`) from an old install. What is the easiest way to resolve this given `aaa/foo` has not been updated?

I'm hoping there's a way I can copy the source of the missing package to a directory in a `lib` directory of the codebase and map it in `composer.json`... but I don't think `aaa/foo` would recognize that override.
