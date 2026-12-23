# Stack Overflow Question 79560191 — Answers

- Question ID: 79560191
- Question title: Displaying color boxes next to the TailwindCSS class names indicating the color, anywhere such as in class or className attributes
- Question URL: https://stackoverflow.com/questions/79560191/displaying-color-boxes-next-to-the-tailwindcss-class-names-indicating-the-color
- Question author: Harry Northover
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79561483
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79560191/displaying-color-boxes-next-to-the-tailwindcss-class-names-indicating-the-color/79561483#79561483
- Question author: Harry Northover

### Answer Markdown

**TLDR**: Although the first solutions specifically respond to the example in the question, I suggest you consider a much more consistent approach: creating a function to which you always pass only TailwindCSS classes. Then, inform IntelliSense that the function named xy will accept only TailwindCSS classes, so it should handle it accordingly. See more: **Solution #3**.

Well, I checked [my suggestion](https://stackoverflow.com/questions/79560191/displaying-color-boxes-next-to-the-tailwindcss-class-names-indicating-the-color/79560855#comment140308349_79560191), and yes; TailwindCSS IntelliSense fully applies all of its features based on the correct regex patterns.

**Note**: _A prerequisite for the proper validation of my answer is the installation of TailwindCSS IntelliSense._

* [How to install TailwindCSS IntelliSense](https://stackoverflow.com/a/79513027/15167500) - StackOverflow
* [About customizing TailwindCSS IntelliSense](https://stackoverflow.com/a/79525636/15167500) - StackOverflow

<hr><br>

### Solution #1 for plain JavaScript objects

This gives you the correct answer, although I don't think it's the best way. With regex, we can declare the syntax of JS objects so that it attempts to search for TailwindCSS class names in all strings placed as values, and suggest TailwindCSS class names as hints.

TailwindCSS IntelliSense with this setting:
```json
{
  "tailwindCSS.experimental.classRegex": [
    ":\\s*?[\"'`]([^\"'`]*).*?,",
  ],
}
```

**Note**: _For open settings press <kbd>Ctrl</kbd><kbd>P</kbd> and type `Preferences: Open User Settings (JSON)`._

**Important**: _The downside, is that it will be valid for every object. I think this might be a waste of energy and an unnecessary overcomplication of the process._

[![example][1]][1]

<hr><br>

### Solution #2 for plain JavaScript variables

Similarly to objects, regex can also be written for variables.

TailwindCSS IntelliSense with this setting:
```json
{
  "tailwindCSS.experimental.classRegex": [
    "(?:const|let|var)\\s+[\\w$_][_\\w\\d]*\\s*=\\s*['\\\"](.*?)['\\\"]",
  ],
}
```

**Note**: _For open settings press <kbd>Ctrl</kbd><kbd>P</kbd> and type `Preferences: Open User Settings (JSON)`._

**Important**: _The repeated downside, once again, is that it will be valid for every string. I think this might be a waste of energy and an unnecessary overcomplication of the process._

[![example][2]][2]

<hr><br>

### Solution #3 with a special function (recommended)

The advantage of the function is that wherever you want to use a TailwindCSS class, you just need to call it, and it will work immediately, whereas the previous solution will only be available within JS objects.

Instead of relying on regex, I recommend creating a "fake" function that accepts a string as a parameter and simply returns that parameter as the result. This way, you can explicitly tell TailwindCSS IntelliSense that the parameters passed to this function definitely contain TailwindCSS class names, so it will work correctly and consistently anywhere later on.

```js
function tw (input: TemplateStringsArray | string, ...interpolations: any[]): string {
  if (typeof input === "string") {
    return input;
  }

  let result = input[0];
  for (let i = 0; i < interpolations.length; i++) {
    result += interpolations[i] + input[i + 1];
  }
  return result;
}
```

And the parameters of the `tw` function will be correctly handled by TailwindCSS IntelliSense with this setting:
```json
{
  "tailwindCSS.classFunctions": [
    "tw",
  ],
}
```

**Note**: _For open settings press <kbd>Ctrl</kbd><kbd>P</kbd> and type `Preferences: Open User Settings (JSON)`._

**Note**: _The `tw` function doesn't need to be overcomplicated. I simply allowed it to accept the three basic types of string inputs. All three invocation styles return a single concatenated string. For example, in `example_4`, the result would be `"bg-red-500 text-green-400"`._

[![example][3]][3]


  [1]: https://i.sstatic.net/V0EyNmyt.png
  [2]: https://i.sstatic.net/7DB49eKB.png
  [3]: https://i.sstatic.net/1uMCFd3L.png
