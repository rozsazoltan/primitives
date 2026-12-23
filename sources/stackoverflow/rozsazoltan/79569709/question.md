# Stack Overflow Question 79569709

- Question ID: 79569709
- Title: TailwindCSS v4 generates bloated CSS with styles not used in the project
- URL: https://stackoverflow.com/questions/79569709/tailwindcss-v4-generates-bloated-css-with-styles-not-used-in-the-project
- Question author: user435421
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In my `index.css` I have these annotations:
```css
@import "tailwindcss" prefix(tw) source(none);
@source "../content_script";
```

Generated CSS file has styles with names that are not under `content_script` and not anywhere in my project
```css
@layer base {
  *, :after, :before, ::backdrop {
    box-sizing: border-box;
    border: 0 solid;
    margin: 0;
    padding: 0;
  }

  ::file-selector-button {
    box-sizing: border-box;
    border: 0 solid;
    margin: 0;
    padding: 0;
  }
  
  /* ... */
}
/* ... */
```

How to get rid of unnecessary generated styles? Have them not be generated at all?
