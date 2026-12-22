# Stack Overflow Question 76892087

- Question ID: 76892087
- Title: Laravel10, Interia, svelte setting shows warning
- URL: https://stackoverflow.com/questions/76892087/laravel10-interia-svelte-setting-shows-warning
- Question author: ISHITOYA Kentaro
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm new to svelte and Interia.
I've setup an application with Laravel10,Interia and svelte.

app.ts goes like

```
import { createInertiaApp } from "@inertiajs/svelte";

createInertiaApp({
    resolve: (name) => {
        const pages = import.meta.glob("./components/pages/**/*.svelte", {
            eager: true,
        });

        return pages[`./components/pages/${name}.svelte`];
    },

    setup({ el, App, props }) {
        console.log(el, App, props)
        new App({ target: el, props });
    },
});
```

the application is working well. But it shows several warnings in console. Is it ignorable?

```
14:47:08.566 <App> was created with unknown prop 'initialPage' @inertiajs_svelte.js:6629:15
14:47:08.566 <App> was created with unknown prop 'resolveComponent' @inertiajs_svelte.js:6629:15
14:47:08.566 <Index> received an unexpected slot "default". index.mjs:2380:20
14:47:08.566 <Index> was created with unknown prop 'errors' Index.svelte:79:92
```

[![warnings in browser console][1]][1]


  [1]: https://i.sstatic.net/h5lpR.png
