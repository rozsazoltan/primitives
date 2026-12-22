# Stack Overflow Question 79648382 — Answers

- Question ID: 79648382
- Question title: How to import a CSS font conditional on `html[lang]` attribute
- Question URL: https://stackoverflow.com/questions/79648382/how-to-import-a-css-font-conditional-on-htmllang-attribute
- Question author: Anton Strogonoff
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79648397
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79648382/how-to-import-a-css-font-conditional-on-htmllang-attribute/79648397#79648397
- Question author: Anton Strogonoff

### Answer Markdown

Not at all. The `@import` statements must be placed at the very top of the CSS file, before anything else.
If you want to load a font conditionally, you'll need to use JavaScript.
You can still use the `font-family` name even if the font hasn't actually been loaded.

* [`@import` CSS at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/@import) - MDN Docs

> An `@import` rule must be defined at the top of the stylesheet [...]

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    if (document.documentElement.lang === "ja") {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@100..900&display=swap";
      document.head.appendChild(link);
    }

<!-- language: lang-css -->

    html[lang="ja"] {
      article {
        font-family: "Noto Sans JP", sans-serif;
      }
    }

<!-- language: lang-html -->

    <html lang="ja">
      <article>Hello World</article>
    </html>

<!-- end snippet -->

You can implement the process during language switching as well, allowing you to load the desired font when the language changes.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const loadFont = ({ id, href }) => {
      if (document.getElementById(id)) return;

      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
    };

    const loadFontByLanguage = (lang) => {
      const fontMap = {
        ja: {
          id: "font-noto-jp",
          href: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@100..900&display=swap"
        },
        ko: {
          id: "font-noto-kr",
          href: "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@100..900&display=swap"
        }
      };
      
      if (fontMap[lang]) {
        loadFont(fontMap[lang]);
      }
    };

    document.addEventListener("DOMContentLoaded", () => {
      const initialLang = document.documentElement.lang || "en";
      loadFontByLanguage(initialLang);
      select.value = initialLang;
    });

    const select = document.getElementById("language-select");
    select.addEventListener("change", () => {
      const lang = select.value;
      document.documentElement.lang = lang;
      loadFontByLanguage(lang);
    });


<!-- language: lang-css -->

    html[lang="ja"] {
      article {
        font-family: "Noto Sans JP", sans-serif;
      }
    }

    html[lang="ko"] {
      article {
        font-family: "Noto Sans KR", sans-serif;
      }
    }


<!-- language: lang-html -->

    <html lang="ko">
      <label for="language-select">Choose language:</label>
      <select id="language-select">
        <option value="en">English</option>
        <option value="ja">Japanese</option>
        <option value="ko">Korean</option>
      </select>
      
      <article>Hello World</article>
    </html>


<!-- end snippet -->
