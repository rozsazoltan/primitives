# Stack Overflow Question 79718853 — Answers

- Question ID: 79718853
- Question title: Tailwind 3 not recognizing width/height rules when elements are loaded dynamically
- Question URL: https://stackoverflow.com/questions/79718853/tailwind-3-not-recognizing-width-height-rules-when-elements-are-loaded-dynamical
- Question author: BoundForGlory
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79718905
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79718853/tailwind-3-not-recognizing-width-height-rules-when-elements-are-loaded-dynamical/79718905#79718905
- Question author: BoundForGlory

### Answer Markdown

> This also happens when I load components from the database.

That's clear. If you're loading data from a database, the data stored there wasn't known at runtime during the build process. It simply couldn't be mapped in advance.

* [Dynamic class names](https://v3.tailwindcss.com/docs/content-configuration#dynamic-class-names)

> The most important implication of how Tailwind extracts class names is that it will only find classes that exist as complete unbroken strings in your source files.

Loading from JSON seems like a good approach, assuming the paths specified in your `tailwind.config.js` are correct. The reason why `bg-blue-500` might be working could be that it was also used in another file where the scanning succeeded. So, I would say that the JSON file wasn't successfully scanned.
