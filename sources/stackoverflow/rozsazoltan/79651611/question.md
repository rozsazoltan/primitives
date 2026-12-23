# Stack Overflow Question 79651611

- Question ID: 79651611
- Title: Override taildwindcss flex-1 style in v4
- URL: https://stackoverflow.com/questions/79651611/override-taildwindcss-flex-1-style-in-v4
- Question author: Ivo Udelsmann
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've trying to update tailwindcss from v3 to v4, but can't migrate a customization I used to have.

My configuration file, has the following:

```js
[...]
theme: {
    extend: {      
      flex: {
          1: "1 1 0px",
      },
    },
[...]
```

I did this customization to avoid having to migrate much of my templates that were using flex like that.

After migrating to v4 the class `flex-1` applied the default `flex: 1` style. Is there a way to keep this customization? The only solution I found was to use a custom variable like `flex-(<custom-property>)`. But I would prefer the keep the original class.
