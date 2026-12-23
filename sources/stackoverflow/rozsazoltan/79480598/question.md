# Stack Overflow Question 79480598

- Question ID: 79480598
- Title: Visual Studio Code (PHP) tooltip transforms to real characters and the code crashes
- URL: https://stackoverflow.com/questions/79480598/visual-studio-code-php-tooltip-transforms-to-real-characters-and-the-code-cras
- Question author: Cipo
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown


[![see the highlighted parts][1]][1]


  [1]: https://i.sstatic.net/oTDsJKOA.png

Sometimes VSCode goes crazy and converts the tooltip to real characters and the code crashes because it doesn't understand what `baseOptions:` means.

I don't want to turn off the tooltip.
How can I turn it off so it turns into source code?

```php
public function behaviors() {
    return HandleAuth::behaviors(
        [
            "verbs" => [
                "class" => VerbFilter::class
            ]
        ]
    );
}
```
