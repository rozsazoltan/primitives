# Stack Overflow Question 64742287 — Answers

- Question ID: 64742287
- Question title: Background image not showing up with React + TailwindCSS
- Question URL: https://stackoverflow.com/questions/64742287/background-image-not-showing-up-with-react-tailwindcss
- Question author: Fernando Correia
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79775529
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/64742287/background-image-not-showing-up-with-react-tailwindcss/79775529#79775529
- Question author: Fernando Correia

### Answer Markdown

### TailwindCSS v4

From v4 `theme.extend.backgroundImage` was deprecated:
* [`backgroundImage` in tailwind.config.js not working after upgrade to TailwindCSS v4](https://stackoverflow.com/a/79727493/15167500)

> I see that, similar to the `--background-color-*` namespace, there is also a `--background-image-*` namespace. These namespaces are undocumented.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --background-image-orange-gradient: linear-gradient(0deg, rgba(255, 85, 0, 1) 0%, rgba(250, 180, 122, 1) 100%);
      --background-image-logo: url('https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico');
    }
    </style>

    <div class="p-1 flex gap-1">
      <!-- Default bg-* utility with background-color property -->
      <div class="bg-orange-300 size-32 border-2"><!-- ... --></div>

      <!-- New bg-* utility with background-image property -->
      <div class="bg-logo size-32 border-2"><!-- ... --></div>
      <div class="bg-orange-gradient size-32 border-2"><!-- ... --></div>
    </div>

<!-- end snippet -->

In your case:

```css
/* ./css/main.css */
@theme {
  --background-image-white-landing: url("../../../assets/images/wave_light.svg");
  --background-image-black-landing: url("../../../assets/images/wave_black.svg");
}
```

```html
<div className="bg-white-landing">...</div>
<div className="bg-black-landing">...</div>
```

**Note**: Since your SVG files were originally located two levels above the `tailwind.config.js` (root folder), I should note that this is bad practice. You should store the files within the project and ship them along with it. Generally, place them in the public folder so that the client can also access and download them. If the client cannot load the images because they are not accessible, that problem needs to be addressed first. Once the images are publicly accessible, you should use a relative reference in the code pointing to the correct location.
