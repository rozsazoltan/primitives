# Stack Overflow Question 76048354 — Answers

- Question ID: 76048354
- Question title: Tailwind CSS isn't showing up on my browser
- Question URL: https://stackoverflow.com/questions/76048354/tailwind-css-isnt-showing-up-on-my-browser
- Question author: dms02
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76048395
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76048354/tailwind-css-isnt-showing-up-on-my-browser/76048395#76048395
- Question author: dms02

### Answer Markdown

### 1.) Import css to app

`import './<path>/index.css'` to `app.js` or `index.js`

### 2.) Syntax

**BAD**
```json
content: [
  "./src/**/*.html,js",
  "./UI/**/*.html,js",
  "./pages/**/*.js"
],
```

**GOOD**
```json
content: [
  "./src/**/*.html",
  "./src/**/*.js",
  "./UI/**/*.html",
  "./UI/**/*.js",
  "./pages/**/*.js"
],
```

Or if you like short code, use `{` and `}`:

```json
content: [
  "./src/**/*.{html,js}",
  "./UI/**/*.{html,js}",
  "./pages/**/*.js"
],
```

More information for this can find [here](https://tailwindcss.com/docs/installation). (second step)
