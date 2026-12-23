# Stack Overflow Question 70597881

- Question ID: 70597881
- Title: Exclude a class being tree-shaken by Tailwind
- URL: https://stackoverflow.com/questions/70597881/exclude-a-class-being-tree-shaken-by-tailwind
- Question author: Jonathan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Is there a way to exclude certain classes from being tree-shaken? The reason I ask is that in my JavaScript I'm using an [arbitrary-value](https://tailwindcss.com/docs/background-image#arbitrary-values) e.g. `bg-[url('/img/hero-pattern.svg')]` but the `url` is passed via a Vue computed property e.g. 
```
bg-[url('${this.image}')]
```

I don't think this is being recognized, although I'm not certain.

I'm aware of how to use `tailwind.config.js` with the `purge` option, and the issue does not seem to be there, because other classes in the Vue component are included.

I'm using the `mode: 'jit'` option to allow arbitrary values.
