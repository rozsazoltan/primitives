# Stack Overflow Question 79688769

- Question ID: 79688769
- Title: How to handle variable mappings with Tailwind 4.*?
- URL: https://stackoverflow.com/questions/79688769/how-to-handle-variable-mappings-with-tailwind-4
- Question author: Tim
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've used Tailwind for years now. And last few days were giving me a headache with a new Laravel project. My usual code stopped working:
```css
@layer utilities {
  @mixin text-color($slug...) {
    color: var(--#{$slug}) !important;

    a {
      color: var(--#{$slug}) !important;
    }
  }

  @each $color in $colors {
    $slug: map.get($color, "slug");
    .text-#{$slug} {
      @include text-color($slug);
    }
  }
}
```

Now I know that Tailwind 4 and up does not support SASS anymore. Is SASS dead? Yes, I know I should now use `@utility` in CSS (read: not SASS). But how to handle more complex SASS variable maps? 

Does anyone know how to handle this from now on? 
