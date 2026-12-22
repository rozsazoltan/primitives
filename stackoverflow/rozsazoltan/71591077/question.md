# Stack Overflow Question 71591077

- Question ID: 71591077
- Title: How to make page adaptive in tailwind?
- URL: https://stackoverflow.com/questions/71591077/how-to-make-page-adaptive-in-tailwind
- Question author: user18206178
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a Figma design template with login form in pixels:

    

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .form { 
      position: relative;
      width: 632px;
      height: 1280px;
    }

    .row {
      display: grid;
      grid-column-template: 50% 50%
    }

<!-- language: lang-html -->

    <div class="form">
      <div class="row">
        <div><label>Name</label><input></div>
        <div><label>Second Name</label><input></div>
      </div>
    </div>

<!-- end snippet -->

So, I need the set `max-width` to `.form` to avoid input form resizing by full page. Now it is `width: 632px;` in design (vertical form).

How to rewrirte this on TailwindCSS? After reading doc in section [container][1] I did not find width for `width: 632px;`. There are only:

```
container	 None	width: 100%;
sm (640px)	 max-width: 640px;
md (768px)	 max-width: 768px;
lg (1024px)	 max-width: 1024px;
xl (1280px)	 max-width: 1280px;
2xl (1536px) max-width: 1536px;
```

  [1]: https://tailwindcss.com/docs/container


So, how to make form adaptive using tailwind?
