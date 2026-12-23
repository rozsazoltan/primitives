# Stack Overflow Question 79760273

- Question ID: 79760273
- Title: Tailwind functional utilities
- URL: https://stackoverflow.com/questions/79760273/tailwind-functional-utilities
- Question author: melissa chow
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In addition to registering simple utilities with the @utility directive, you can also register functional utilities that accept an argument:
CSS


```
@utility tab-* {
  tab-size: --value(--tab-size-*);
}
```


The special --value() function is used to resolve the utility value.

This is in the tailwind docs. I am not understanding where (--tab-size-*) came from. Isn't tab-size: already there to modify the tab-size? 

I am trying to do this but with an animation, and --progress-width isn't being computed. And my @utility isn't being compiled.
```

@theme {

  --animate-progress-bar: load-progress 2s ease-in-out forwards;
  @keyframes load-progress {
    from {
      width: 0%;
    }
    to {
      width: var(--progress-width);
    }
  }
}
/* prettier-ignore */
@utility progress-* {
  --progress-width: --value(--progress-*)%;
}
```
The animation works when I change the to width to a hardcoded value ( width : 50 % ) 
