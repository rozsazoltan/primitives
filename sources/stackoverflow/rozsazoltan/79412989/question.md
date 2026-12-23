# Stack Overflow Question 79412989

- Question ID: 79412989
- Title: How to configure TailwindCSS 4 to work with an Angular 19 app that uses Sass
- URL: https://stackoverflow.com/questions/79412989/how-to-configure-tailwindcss-4-to-work-with-an-angular-19-app-that-uses-sass
- Question author: arm
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have an Angular 19 app which uses SCSS and I have TailwindCSS 3.4.17 setup and it works.

Now I want to upgrade to TailwindCSS v4. I follow the official instructions to install it on Angular from [here](https://tailwindcss.com/docs/installation/framework-guides/angular) and I get errors. 

> [WARNING] Deprecation [plugin angular-sass]
> 
>     src/styles/_tailwind.scss:1:8:
>       1 │ @import "tailwindcss";
>         ╵         ^

I can add `@use "tailwindcss";` and that resolves that error. But I also get another error:

> X [ERROR] Cannot apply unknown utility class: bg-gray-100 [plugin angular-sass]
> 
>     node_modules/tailwindcss/dist/lib.js:17:296:
>       17 │ ...r,{onInvalidCandidate:x=>{throw new Error(`Cannot apply 
> unknown...
>          ╵ 

So I removed all the `@apply` declarations in my `.scss` files, which cleared up the error, but then the `tailwind.config.js` was not used. 

The docs says:
> JavaScript config files are still supported for backward compatibility, but they are no longer detected automatically in v4.
> 
> If you still need to use a JavaScript config file, you can load it explicitly using the @config directive:
> 
> CSS
> @config "../../tailwind.config.js";

So I added the `@config` file to `_tailwindcss.scss` which is included in my `styles.scss` file, and I got errors again:

>  The plugin "angular-sass" was triggered by this import
> 
>     angular:styles/global:styles:2:8:
>       2 │ @import 'src/styles.scss';

How am I supposed to configure Tailwind 4 to work with Angular 19 apps using Sass?
