# Stack Overflow Question 79748119

- Question ID: 79748119
- Title: Tailwind layer classes added twice
- URL: https://stackoverflow.com/questions/79748119/tailwind-layer-classes-added-twice
- Question author: van_folmert
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

After updating from Tailwind v3 to v4, some Tailwind layer classes are added twice causing unwanted overrides, for example when I inspect element's computed styles in Chrome:  
[![enter image description here][1]][1]  
The redundant `.text-center { text-align: center }` from the top overrides `.md\:text-left`.

It was not a problem on Tailwind v3:  
[![enter image description here][2]][2]

The main app (which is now on Tailwind v4) imports an external library (that's still on Tailwind v3). The redundant rules come from this external library. Could the version mismatch be the reason?

The library styles are imported in the following order in app's `main.ts`:
```
import '@company/library/styles.css' // styles of external library that uses Tailwind v3
import '@/assets/styles/tailwind.css' // contains @import "tailwindcss"
import '@/assets/styles/scss/main.scss' // main styles of the host app
```

Tailwind runs in jit mode and adding `styles.css` to `content` array in Tailwind config has no effect.

  [1]: https://i.sstatic.net/2fNrLeiM.png
  [2]: https://i.sstatic.net/oUkYqWA4.png
