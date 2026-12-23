# Stack Overflow Question 79597331

- Question ID: 79597331
- Title: How to use hsl() function in tailwind @theme directive
- URL: https://stackoverflow.com/questions/79597331/how-to-use-hsl-function-in-tailwind-theme-directive
- Question author: Skunka
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to define color variant with css `hsl()` function within Tailwind 4 `@theme` directive but it doesn't apply : 

```css
@theme {
	/* Colors */
	--color-primary: #006fa0;

	/* Darken colors */
	--theme-color-primary-darken: hsl(from var(--color-primary) h s calc(l - 5));

	/* Lighten colors */
	--theme-color-primary-lighten: hsl(from var(--color-primary) h s calc(l - 5));
}
```

Darken and lighten colors variant are exactly the same as the original. 

I've take a look at somes existings answers like [how-to-use-hsl-custom-color-in-tailwind-in-react](https://stackoverflow.com/questions/77360585/how-to-use-hsl-custom-color-in-tailwind-in-react) but they all said to use `tailwind.config.js` but Tailwind 4 has now a `zero-config` approach so I was wondering how can I achieve my colors variations directly within css file ? 
