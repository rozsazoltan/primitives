# Stack Overflow Question 79873562

- Question ID: 79873562
- Title: Tailwind CSS generates incorrect compiled CSS for escaped characters of JavaScript strings
- URL: https://stackoverflow.com/questions/79873562/tailwind-css-generates-incorrect-compiled-css-for-escaped-characters-of-javascri
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

When passing a TailwindCSS class name as a string, I do not need to escape the backslash in order to include it as a string. Since TailwindCSS analyzes the source code directly, this also results in correctly generated CSS:

```html
<div className="after:content-['\a0_·_']" /> {/* class="after:content-['\a0_·_']" */}
```

```css
@layer utilities {
  /* for after:content-['\a0_·_'] */
  .after\:content-\[\'\\a0_·_\'\] {
    &::after {
      --tw-content: '\a0 · ';
      content: var(--tw-content);
    }
  }
}
```

However, when passing it within a JSX expression, the backslash is treated as a special character, so [it must be escaped](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#using_special_characters_in_strings) in order to be represented as a string. In this case, the generated CSS corresponding to the class in the source code is incorrect, because it does not take into account that the double backslash in the source becomes a single backslash in the JSX output.

In this case, TailwindCSS would generate the correct CSS, but JSX does not pass the backslash through as a string
```html
<div className={"after:content-['\a0_·_']"} /> {/* class="after:content-['a0_·_']" */}
```

so I have to use the following option instead:
```html
<div className={"after:content-['\\a0_·_']"} /> {/* class="after:content-['\a0_·_']" */}
```

And TailwindCSS interprets it as if both backslashes were preserved as literal text in the JSX code:
```css
@layer utilities {
  /* for after:content-['\\a0_·_'] */
  .after\:content-\[\'\\\\a0_·_\'\] {
    &::after {
      --tw-content: '\\a0 · ';
      content: var(--tw-content);
    }
  }
}
```

How can I ensure that, even though I have to use a double backslash in the JSX code, TailwindCSS still generates the class name correctly with a single backslash?
