# Stack Overflow Question 79860030 — Answers

- Question ID: 79860030
- Question title: html-validate class-pattern: How to allow Tailwind CSS syntax while enforcing kebab-case?
- Question URL: https://stackoverflow.com/questions/79860030/html-validate-class-pattern-how-to-allow-tailwind-css-syntax-while-enforcing-ke
- Question author: Kevin Dodiya
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79860078
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79860030/html-validate-class-pattern-how-to-allow-tailwind-css-syntax-while-enforcing-ke/79860078#79860078
- Question author: Kevin Dodiya

### Answer Markdown

**NOTE**: _But I think this is too much fuss over nothing. Ultimately, if you enter an invalid Tailwind CSS class, it simply won't work._

So the question is related to an [npm package](https://gitlab.com/html-validate/html-validate), and from your configuration only this part is relevant:
```json
{
  "rules": {
    "class-pattern": [
      "error",
      {
        "pattern": "kebabcase"
      }
    ]
  }
}
```

The documentation for the mentioned `class-pattern` rule:
* [Require a specific class format](https://html-validate.org/rules/class-pattern.html)
* [Predefined patterns](https://html-validate.org/pattern.html)

From the [test files](https://gitlab.com/html-validate/html-validate/-/blob/master/src/rules/class-pattern.spec.ts) it is clear that it accepts regex, and even multiple rules/regexes/combinations in `string[]` format as well.

The regex for matching Tailwind CSS classes:
```none
^([a-zA-Z0-9-]+:)*-?[a-zA-Z0-9-]*-([a-zA-Z0-9]+|\d+(\.\d+)?|\[[^\]]+\]|\(--[^\)]+\))?(\/([a-zA-Z0-9]+|\d+(\.\d+)?|\[[^\]]+\]|\(--[^\)]+\)))?!?$
```
* [Tests](https://regexr.com/8j4v5)

I didn't go overboard, but the general syntax is:
* texts, numbers, and hyphens can appear as variants
* variants are joined with `:`
* texts, numbers, and hyphens are allowed in the class name
* in the class name, after the last hyphen, `[]` usage is allowed, containing almost any text
* in the class name, after the last hyphen, `()` usage is allowed, containing a CSS variable
* after the value in the class name, a `/` is allowed, followed by another value
* an optional `!` is allowed at the very end of the class name

It seems that in the case of predefined rules, the developers did not consider Tailwind CSS users. This would be worth opening an issue for, suggesting - via a regex - that it would be useful to make it available under the name "tailwindcss".

The configuration is a JSON file, and if you paste the previous regex into it, you will be greeted with the following error message:

> SyntaxError: Bad escaped character in JSON at position 173 (line 8 column 62)

The cause of the error is that in the case of `\b` and other special regex tokens, the backslash (`\`) is itself a special character, which causes the `b` to be interpreted as a literal character. To have the backslash interpreted as a literal character, `\\` must be used, meaning every `\` needs to be replaced with ``\\`:

So the config with regex:
```json
{
  "rules": {
    "class-pattern": [
      "error",
      {
        "pattern": [
          "kebabcase",
          "/^([a-zA-Z0-9-]+:)*-?[a-zA-Z0-9-]*-([a-zA-Z0-9]+|\\d+(\\.\\d+)?|\\[[^\\]]+\\]|\\(--[^\\)]+\\))?(\\/([a-zA-Z0-9]+|\\d+(\\.\\d+)?|\\[[^\\]]+\\]|\\(--[^\\)]+\\)))?!?$/"
        ]
      }
    ]
  }
}
```
