# Stack Overflow Question 79677732 — Answers

- Question ID: 79677732
- Question title: Installing the TailwindCSS Vite plugin with Vite 7 - peer vite@"^5.2.0 || ^6" from @tailwindcss/vite@4.1
- Question URL: https://stackoverflow.com/questions/79677732/installing-the-tailwindcss-vite-plugin-with-vite-7-peer-vite5-2-0-6-fr
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79677733
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79677732/installing-the-tailwindcss-vite-plugin-with-vite-7-peer-vite5-2-0-6-fr/79677733#79677733
- Question author: rozsazoltan

### Answer Markdown

### Vite 6

Basically, I recommend waiting for official support, and in the meantime, create your project with Vite 6. Vite 7 has only been out for a day.

* [Scaffolding your first Vite project](https://vite.dev/guide/#scaffolding-your-first-vite-project) - Vite Docs

```none
npm create vite@6
```

### Vite Latest

But even with `npm create vite@latest`, it's possible to override the TailwindCSS Vite plugin's requirements. Add this to the end of your `package.json` file:

* [How do I override nested NPM dependency versions?](https://stackoverflow.com/a/48524488/15167500) - StackOverflow

```json
{
  "dependencies": {
    "vite": "^7",
    "tailwindcss": "^4",
    "@tailwindcss/vite": "^4"
  },
  "overrides": {
    "@tailwindcss/vite": {
      "vite": "^7.0.0"
    }
  }
}
```

Then install it:

```none
npm install
```
