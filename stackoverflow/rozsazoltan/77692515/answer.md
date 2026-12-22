# Stack Overflow Question 77692515 — Answers

- Question ID: 77692515
- Question title: v-img not showing image from folder
- Question URL: https://stackoverflow.com/questions/77692515/v-img-not-showing-image-from-folder
- Question author: thefonso
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 77693223
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77692515/v-img-not-showing-image-from-folder/77693223#77693223
- Question author: thefonso

### Answer Markdown

### Solution for Gridsome

https://gridsome.org/docs/images

While reading through the Gridsome documentation, I found information about referencing the `src` folder using the `~` symbol instead of the usual `@`.

> Gridsome has a built-in <g-image> component that outputs an optimized progressive image. It also resizes and crops in real-time when developing.
> 
> A typical image component will look like this:

```html
<g-image src="~/image.png" width="500"/>
```

> `~` is an alias to `/src/` folder.

### Summary

Although there are [currently active questions in the code repository](https://github.com/gridsome/gridsome/issues/60) regarding the solution, I leave this here just as an interesting note.

In Vue applications, [statically stored images and others are always easily reusable](https://stackoverflow.com/a/77693147/15167500).

## Answer 2 of 2

- Answer ID: 77693147
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77692515/v-img-not-showing-image-from-folder/77693147#77693147
- Question author: thefonso

### Answer Markdown

The image from the `src` folder will not be published automatically. You cannot simply reference a file in the `src` folder. However, there are several ways to overcome this.

### Solution


**Use the public folder.** All content in every `public` folder will be included in your application, so if you move the `assets` folder there, you can refer to it as `./assets`.

```html
<img src="./assets/images/figma3d.png">
```

If this is a complex application, I suggest setting the root path so that references to every image or font, etc., will originate from the domain regardless of the current URL.

```html
<base href="/">
```

### More information

- [Setting the root location with the `<base>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/base)
