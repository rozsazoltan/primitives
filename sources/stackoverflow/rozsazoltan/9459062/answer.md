# Stack Overflow Question 9459062 — Answers

- Question ID: 9459062
- Question title: In which order do CSS stylesheets override?
- Question URL: https://stackoverflow.com/questions/9459062/in-which-order-do-css-stylesheets-override
- Question author: ian5v
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79777970
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/9459062/in-which-order-do-css-stylesheets-override/79777970#79777970
- Question author: ian5v

### Answer Markdown

Although the question gives an example of loading two separate CSS files, the common use case is to embed them into a single CSS file:

**index.html**
```html
<link href="index.css" rel="stylesheet" type="text/css" />
```

**index.css**
```css
@import "./path/to/styles.css";
@import "./path/to/master.css";
```

In this case, however, you have the option to specify which CSS layer each file should belong to, allowing us to strongly influence their priority regardless of the loading order:

* [What is the order of precedence for CSS? How to working CSS Cascade Layers?](https://stackoverflow.com/a/79777221/15167500)

**index.html**
```html
<link href="index.css" rel="stylesheet" type="text/css" />
```

**index.css**
```css
@layer reset, components;

@import "./path/to/styles.css" layer(components);
@import "./path/to/master.css" layer(reset);
```

Now, due to the order of the layers, `master.css` was loaded into the `reset` layer and its entire content will be weaker than the previously loaded `styles.css`, which you placed in the stronger `components` layer.

Or, as unlayered, the previously loaded content can also be stronger than any of the layers:

**index.html**
```html
<link href="index.css" rel="stylesheet" type="text/css" />
```

**index.css**
```css
@layer reset, components;

@import "./path/to/styles.css" layer(components);
@import "./path/to/important.css";
@import "./path/to/master.css" layer(reset);
```

Now `important.css` is unlayered, making it stronger than any CSS layer declared earlier or later.

So, the use of [CSS Cascade Layers](https://stackoverflow.com/a/79777221/15167500), introduced in 2022, is highly recommended, as it allows you to define the strength of your individual styles with a completely new approach.
