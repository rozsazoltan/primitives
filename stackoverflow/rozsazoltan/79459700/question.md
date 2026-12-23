# Stack Overflow Question 79459700

- Question ID: 79459700
- Title: Invalid path setting in background image of tailwindcss with parcel
- URL: https://stackoverflow.com/questions/79459700/invalid-path-setting-in-background-image-of-tailwindcss-with-parcel
- Question author: just Impartial
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using parcel with tailwindcss for my project. I have installed parcel, tailwindcss,  @tailwindcss/postcss according to [the original docs in tailwind](https://tailwindcss.com/docs/installation/framework-guides/parcel). My html tag looks like this:
```html
<div class="bg-[url(great_image.png)]">Some text...</div>
```
However, when I build it with `npx parcel index.html`. It will automatically build a hash for it and generate a file like great_image.a187b2.png. Meanwhile, the html file's url remains the same unlike the link which will be automatically changed to great_image.a187b2.png. Causing a 404 error on the image. 

An alternative approach to solve this problem is to use normal css instead of tailwind, just like below:
```html
<div class="backgroundimg">Some text...</div>
<style>
.backgroundimg {
    background-image: url(great_image.png);
}
</style>
```
Doing so the builder will change the link to the one that has hash on the filename. But, I wonder is there a better approach?
