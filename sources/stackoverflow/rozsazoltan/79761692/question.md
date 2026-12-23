# Stack Overflow Question 79761692

- Question ID: 79761692
- Title: Angular not detecting `@use "tailwindcss";` and other changes in `.scss` files
- URL: https://stackoverflow.com/questions/79761692/angular-not-detecting-use-tailwindcss-and-other-changes-in-scss-files
- Question author: Bruno Miguel
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Angular v20 and Tailwind CSS v4. I have everything set up as per the documentation.

Tailwind works great — for instance, if I define an element's class with a Tailwind utility class, the view is immediately refreshed accordingly.

But to keep things organized, I have created a `_custom.scss` file so I can define some custom "components" to reuse across the application.

The problem is, if I modify this file, nothing changes in the views. However, if I reload the app, the new styles are applied correctly.

Angular is set up to use SCSS.

    "schematics": {
      "@schematics/angular:component": {
        "style": "scss"
      }
    }

in `.postcssrc.json` I have this

    {
      "plugins": {
        "@tailwindcss/postcss": {}
       }
    }


In `styles.scss` I have this

    @use "tailwindcss";
    @use "custom";

In `_custom.scss` I have this

    @layer components { ... }

Am I missing something?
