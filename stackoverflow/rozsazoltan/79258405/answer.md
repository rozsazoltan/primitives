# Stack Overflow Question 79258405 — Answers

- Question ID: 79258405
- Question title: How do I resolve deleted Packagist package that was a dependency of a dependency?
- Question URL: https://stackoverflow.com/questions/79258405/how-do-i-resolve-deleted-packagist-package-that-was-a-dependency-of-a-dependency
- Question author: Coder1
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79258434
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79258405/how-do-i-resolve-deleted-packagist-package-that-was-a-dependency-of-a-dependency/79258434#79258434
- Question author: Coder1

### Answer Markdown

If you have the deleted `bbb/bar` package, place it in a local folder.

In the composer.json file of the downloaded and locally placed `bbb/bar` package, set the required version number:
```json
{
    "name": "bbb/bar",
    "description": "...",
    "type": "library",
    "version": "1.2.3", // Here
}
```

Then, in the project where you are using `aaa/foo`, reference your local package so that it can be installed as a "dependency":

```json
"repositories": [
    {
        "type": "path",
        "url": "./lib/bbb-bar"
    }
],
"require": {
    "aaa/foo": "^1.0",
    "bbb/bar": "1.2.3"
}
```
