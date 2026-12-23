# Stack Overflow Question 10992921 — Answers

- Question ID: 10992921
- Question title: How to remove emoji code using JavaScript?
- Question URL: https://stackoverflow.com/questions/10992921/how-to-remove-emoji-code-using-javascript
- Question author: manraj82
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79511230
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/10992921/how-to-remove-emoji-code-using-javascript/79511230#79511230
- Question author: manraj82

### Answer Markdown

**TLDR**: I logically explained the answer from start to finish, and the solution I recommend is at the end of the answer; but here at the beginning of the answer, I also highlight it if that's all you're interested in:
* `\p{Extended_Pictographic}` (what excludes emojis)
* with `\p{Emoji_Component}` (what excludes color-modifiers - unfortunately it also excludes `*` and `#` and number (0-9, `\d`) chars, but you can preserve them using `(?!(\*|#|\d))`).

```js
function removeEmojis(str) {
  return str.replace(/(?!(\*|#|\d))[\p{Extended_Pictographic}\p{Emoji_Component}]/gu, '');
}
```

Or if you want to keep the characters `*#0123456789` but remove the emoji versions `*️⃣#️⃣0️⃣1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣🔟`, you need to specifically filter out these emojis like this:
* `[\u0030-\u0039]\ufe0f?[\u20e3]` will exclude `1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣🔟` but not `0123456789`
* `[\u002A\u0023]?\ufe0f?[\u20e3]` will exclude `*️⃣#️⃣` but not `*#`

```js
function removeEmojis(str) {
  return str.replace(/(?!(\*|#|\d))[\p{Extended_Pictographic}\p{Emoji_Component}]|[\u0030-\u0039]\ufe0f?[\u20e3]|[\u002A\u0023]?\ufe0f?[\u20e3]/gu, '');
}
```

Or, if filtering out color modifiers is not an issue for you because you only want to filter out simpler emojis, using just `Extended_Pictographic` might be sufficient:

```js
function removeEmojis(str) {
  return str.replace(/[\p{Extended_Pictographic}]/gu, '');
}
```

This solution filters out all official emojis, which you can find here:
* https://www.unicode.org/Public/draft/emoji/emoji-test.txt - Base Emojis
* https://www.unicode.org/Public/draft/emoji/emoji-sequences.txt - Sequences
* https://www.unicode.org/Public/draft/emoji/emoji-zwj-sequences.txt - ZWJ Sequences

<hr><br>

I saw the `{Emoji}` and other Unicode character class escapes in some answers to achieve the goal, but no one explains how they work, which have been part of the baseline since July 2015:

* [Unicode character class escape: `\p{...}`, `\P{...}`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape) - MDN Docs
* [Table 70: Binary Unicode property aliases and their canonical property names](https://tc39.es/ecma262/multipage/text-processing.html#table-binary-unicode-properties) - ECMAScript Language Specification
* [Table 71: Binary Unicode properties of strings](https://tc39.es/ecma262/multipage/text-processing.html#table-binary-unicode-properties-of-strings) - ECMAScript Language Specification
* [UTS #51: Definitions](https://unicode.org/reports/tr51/#Definitions) - Unicode Emoji Docs

The `{Emoji}`, as [mentioned in some of the answers](https://stackoverflow.com/a/63464318/15167500), can indeed be used to filter emojis. However, unfortunately, it also filters out numbers, as [pointed out in a comment](https://stackoverflow.com/a/63464318/15167500#comment129432014_63464318). So, this is not a complete solution.

However, we do have the option to filter emojis using Unicode character class escapes, in several ways. One approach is to not filter every emoji, meaning we keep characters like 1, 2, 3, ... and ❤, etc. by `{Emoji_Presentation}`.

* [1.4.2 Emoji Presentation](https://unicode.org/reports/tr51/#Emoji_Presentation) - Unicode Emoji Docs

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    function removeEmojis (str) {
      return str.replace(/[\p{Emoji_Presentation}]/gu, '');
    }

    let text = "Hello 🌍! This is a test with ❤️ and 123. 😃";
    let cleanedText = removeEmojis(text);

    console.log(cleanedText); // "Hello ! This is a test with ❤️ and 123."

<!-- end snippet -->

To filter out emojis composed of multiple characters, you can also use: `\u200B-\u200D\uFE0F\u20E3`

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    function removeEmojis (str) {
      return str.replace(/[\p{Emoji_Presentation}\u200B-\u200D\uFE0F\u20E3]/gu, '');
    }

    let text = "Hello 🌍! This is a test with ❤️ and 123. 😃";
    let cleanedText = removeEmojis(text);

    console.log(cleanedText); // "Hello ! This is a test with ❤ and 123."

<!-- end snippet -->

### Recommended

However, after reviewing the mentioned tables, the most promising one seems to be `Extended_Pictographic`:

> * These characters are pictographic, or otherwise similar in kind to characters with the Emoji property.
> * The `Extended_Pictographic` property is used to customize segmentation (as described in [[UAX29](https://unicode.org/reports/tr51/#UAX29)] and [[UAX14](https://unicode.org/reports/tr51/#UAX14)]) so that possible future emoji ZWJ sequences will not break grapheme clusters, words, or lines. Unassigned codepoints with Line_Break=ID in some blocks are also assigned the `Extended_Pictographic` property. Those blocks are intended for future allocation of emoji characters.

* [ED-4. extended pictographic character](https://unicode.org/reports/tr51/#def_level1_emoji) - Unicide Emoji Docs

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    function removeEmojis (str) {
      return str.replace(/[\p{Extended_Pictographic}]/gu, '');
    }

    let text = `
      ABCDEFGHIJKLMNOPQRSTUVWXYZ
      abcdefghijklmnopqrstuvwxyz
      * # 0123456789 /* unfortunately excluded by Emoji_Component */
      *️⃣ #️⃣ 0️⃣1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣🔟 /* excluded by Emoji_Component */
      !@#$%^&*()-_=+[]{};:'",.<>?/
      /* https://www.unicode.org/Public/draft/emoji/emoji-test.txt */
      😀😃😄😁😆😅😂🤣😊😇🙂🙃😉😌😍🥰😘
      /* https://www.unicode.org/Public/draft/emoji/emoji-sequences.txt */
      ⌚..⌛⏩..⏬⏰⏳◽..◾☔..☕♈♓♿
      /* https://www.unicode.org/Public/draft/emoji/emoji-zwj-sequences.txt */
      👨‍❤️‍👨👨‍❤️‍💋‍👨👨‍👦👨‍👦‍👦👨‍👧👨‍👧‍👦👨‍👧‍👧👨‍👨‍👦👨‍👨‍👦‍👦👨‍👨‍👨🏻‍❤️‍👨🏾
    `;
    let cleanedText = removeEmojis(text);

    console.log(cleanedText);

<!-- end snippet -->

Note: _It was [mentioned earlier](https://stackoverflow.com/a/67482336/15167500), but without further explanation. However, I recently discovered in another question that someone [reached a similar conclusion through a similar approach as mine](https://stackoverflow.com/a/64007175/15167500)._

To remove some rare combining characters that appear in the ZWJ sequence, it may also be necessary to disable every element of the `Emoji_Component`; for example, for the emoji 👨🏻‍❤️‍👨🏾, where you can filter out the ‍️‍‍️‍‍‍‍‍‍‍‍‍‍‍‍‍‍‍‍‍🏻‍️‍🏾 "color-modifier" characters:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    function removeEmojis (str) {
      return str.replace(/[\p{Extended_Pictographic}\p{Emoji_Component}]/gu, '');
    }

    let text = `
      ABCDEFGHIJKLMNOPQRSTUVWXYZ
      abcdefghijklmnopqrstuvwxyz
      * # 0123456789 /* unfortunately excluded by Emoji_Component */
      *️⃣ #️⃣ 0️⃣1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣🔟 /* exclude by Emoji_Component */
      !@#$%^&*()-_=+[]{};:'",.<>?/
      /* https://www.unicode.org/Public/draft/emoji/emoji-test.txt */
      😀😃😄😁😆😅😂🤣😊😇🙂🙃😉😌😍🥰😘
      /* https://www.unicode.org/Public/draft/emoji/emoji-sequences.txt */
      ⌚..⌛⏩..⏬⏰⏳◽..◾☔..☕♈♓♿
      /* https://www.unicode.org/Public/draft/emoji/emoji-zwj-sequences.txt */
      👨‍❤️‍👨👨‍❤️‍💋‍👨👨‍👦👨‍👦‍👦👨‍👧👨‍👧‍👦👨‍👧‍👧👨‍👨‍👦👨‍👨‍👦‍👦👨‍👨‍👨🏻‍❤️‍👨🏾
    `;
    let cleanedText = removeEmojis(text);

    console.log(cleanedText);

<!-- end snippet -->

Unfortunately, the `Emoji_Component` also filters out all the `*` and the `#` and number (0-9, `\d`) characters along with the modifiers in the string, which we want to keep, like this `(?!(\*|#|\d))`:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    function removeEmojis(str) {
      return str.replace(/(?!(\*|#|\d))[\p{Extended_Pictographic}\p{Emoji_Component}]/gu, '');
    }

    let text = `
      ABCDEFGHIJKLMNOPQRSTUVWXYZ
      abcdefghijklmnopqrstuvwxyz
      * # 0123456789 /* unfortunately excluded by Emoji_Component, but keep by (?!(\*|#|\d) as normal chars */
      *️⃣ #️⃣ 0️⃣1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣🔟 /* exclude by Emoji_Component, but keep by (?!(\*|#|\d) as normal chars */
      !@#$%^&*()-_=+[]{};:'",.<>?/
      /* https://www.unicode.org/Public/draft/emoji/emoji-test.txt */
      😀😃😄😁😆😅😂🤣😊😇🙂🙃😉😌😍🥰😘
      /* https://www.unicode.org/Public/draft/emoji/emoji-sequences.txt */
      ⌚..⌛⏩..⏬⏰⏳◽..◾☔..☕♈♓♿
      /* https://www.unicode.org/Public/draft/emoji/emoji-zwj-sequences.txt */
      👨‍❤️‍👨👨‍❤️‍💋‍👨👨‍👦👨‍👦‍👦👨‍👧👨‍👧‍👦👨‍👧‍👧👨‍👨‍👦👨‍👨‍👦‍👦👨‍👨‍👨🏻‍❤️‍👨🏾
    `;
    let cleanedText = removeEmojis(text);

    console.log(cleanedText);

<!-- end snippet -->


If you want to keep the characters `*#0123456789` but remove the emoji versions `*️⃣#️⃣0️⃣1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣🔟`, you need to specifically filter out these emojis like this:
* `[\u0030-\u0039]\ufe0f?[\u20e3]` will exclude `1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣🔟` but not `0123456789`
* `[\u002A\u0023]?\ufe0f?[\u20e3]` will exclude `*️⃣#️⃣` but not `*#`

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    function removeEmojis(str) {
      return str.replace(/(?!(\*|#|\d))[\p{Extended_Pictographic}\p{Emoji_Component}]|[\u0030-\u0039]\ufe0f?[\u20e3]|[\u002A\u0023]?\ufe0f?[\u20e3]/gu, '');
    }

    let text = `
      /* Normal chars and some special chars: */
      ABCDEFGHIJKLMNOPQRSTUVWXYZ
      abcdefghijklmnopqrstuvwxyz
      !@#$%^&*()-_=+[]{};:'",.<>?/
      
      /* Include: */
      * # 0123456789
      
      /* Exclude: */
      *️⃣ #️⃣ 0️⃣1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣🔟 (emojis)
      
      /* Other emojis: */
      /* https://www.unicode.org/Public/draft/emoji/emoji-test.txt */
      😀😃😄😁😆😅😂🤣😊😇🙂🙃😉😌😍🥰😘
      /* https://www.unicode.org/Public/draft/emoji/emoji-sequences.txt */
      ⌚..⌛⏩..⏬⏰⏳◽..◾☔..☕♈♓♿
      /* https://www.unicode.org/Public/draft/emoji/emoji-zwj-sequences.txt */
      👨‍❤️‍👨👨‍❤️‍💋‍👨👨‍👦👨‍👦‍👦👨‍👧👨‍👧‍👦👨‍👧‍👧👨‍👨‍👦👨‍👨‍👦‍👦👨‍👨‍👨🏻‍❤️‍👨🏾
    `;
    let cleanedText = removeEmojis(text);

    console.log(cleanedText);

<!-- end snippet -->
