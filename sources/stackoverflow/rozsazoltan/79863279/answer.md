# Stack Overflow Question 79863279 — Answers

- Question ID: 79863279
- Question title: How to install the latest Tailwind (v4) in an Ionic/Angular project
- Question URL: https://stackoverflow.com/questions/79863279/how-to-install-the-latest-tailwind-v4-in-an-ionic-angular-project
- Question author: Just Shadow
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79863295
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79863279/how-to-install-the-latest-tailwind-v4-in-an-ionic-angular-project/79863295#79863295
- Question author: Just Shadow

### Answer Markdown

I think your issue is related to SCSS. Tailwind CSS v4 should not be used together with Sass. I believe Ionic is misleading you; this question is really about the relationship between Angular (and the Sass it enforces) and Tailwind CSS v4, and there is already a good answer about this on Stack Overflow as well.

* [How to upgrade TailwindCSS to v4? - With Sass](https://stackoverflow.com/a/79403000/15167500)
* [How to configure TailwindCSS 4 to work with an Angular 19 app that uses Sass](https://stackoverflow.com/a/79413059/15167500)
* [Angular not detecting changes in `.scss` files](https://stackoverflow.com/a/79761697/15167500)
* [`@import "tailwindcss";` does not work when used in a file with an `.scss` extension](https://stackoverflow.com/a/79753232/15167500)
* [Sass and TailwindCSS v4 don't work together, but can be used separately - How to use with CSS modules (`*.module.css` and `<style>`), `@reference`, `@apply`](https://stackoverflow.com/a/79767026/15167500)

So, it is not possible to embed Tailwind CSS v4 into Sass or SCSS files. If you absolutely insist on using this preprocessor, they must be set up and used separately, in isolation from each other.

> ### TailwindCSS v4 and Sass (works, but _independently_ of each other)
> 
> > You **can use TailwindCSS and Sass side by side separately**. Create a **tailwind.css** file (important: **not an .scss** file) with content related only to TailwindCSS, for example in **./css/tailwind.css**:
> > ```css
> > @import "tailwindcss";
> >
> > @theme {
> >   --color-neutral-0: #111;
> > }
> > ```
> > 
> > Then reference this new file in your **styles.scss** like this in **./scss/main.scss**:
> > ```css
> > @use "custom.scss";
> >
> > $primary: #42b883;
> > 
> > body {
> >   background: $primary;
> > }
> > ```
> >
> > You need to include `styles.scss` and `tailwind.css` as separate files in the project. They must not interact with each other or be nested into one another.
> >
> >**main.ts**
> > ```js
> > import "./main.scss";
> > import "./tailwind.css";
> > ```
> 
> * [`tailwindlabs/tailwindcss` discussion #18364: Support Angular SCSS with TailwindCSS v4](https://github.com/tailwindlabs/tailwindcss/discussions/18364#discussioncomment-13542127)
> * [How to use @apply in Tailwind v4?](https://stackoverflow.com/a/79743713/15167500)
> 
> **Note**: _So officially it's not supported and cannot be used together directly, but they can be used side by side. Keep in mind that compatibility issues between TailwindCSS and these preprocessors will not be a priority in the future._

I do not know whether Ionic requires any specific steps, but I believe that through Angular you should be able to properly implement the described independent usage of Sass and Tailwind CSS v4. 

Alternatively, completely dropping Sass and SCSS files could also be a valid approach, since the actual goal is not clear here. In this case, you just need to use plain CSS instead of all SCSS files when connecting to Angular.
