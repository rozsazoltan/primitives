# Stack Overflow Question 79772513

- Question ID: 79772513
- Title: How to force css-variables to recalculate?
- URL: https://stackoverflow.com/questions/79772513/how-to-force-css-variables-to-recalculate
- Question author: Alexandroppolus
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I override `--color` in Child, but the `--bg` value persisted in Parent and remains green for Child. Child should have red. Is there a way to configure or specify something somewhere (not globally for the entire project, but at a specific point)? Something like "late binding" for css-variables.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    body {
      --color: green;
    }

    .parent {
      --bg: var(--color);
    }

    .child {
      --color: red;
      background-color: var(--bg);
    }


<!-- language: lang-html -->

    <body>
      <div class="parent">
        <div class="child">Hello World</div>
      </div>
    </body>


<!-- end snippet -->

* https://codesandbox.io/p/sandbox/xjvd8p

MDN doesn't cover this case (maybe I didn't look hard enough?)
