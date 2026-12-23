# Stack Overflow Question 79638676 — Answers

- Question ID: 79638676
- Question title: Tailwind CSS v4 with Sass: Changes to SCSS Not Reflected Automatically
- Question URL: https://stackoverflow.com/questions/79638676/tailwind-css-v4-with-sass-changes-to-scss-not-reflected-automatically
- Question author: tnina
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79638792
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79638676/tailwind-css-v4-with-sass-changes-to-scss-not-reflected-automatically/79638792#79638792
- Question author: tnina

### Answer Markdown

## Integrating TailwindCSS into Sass is not recommended

Starting with TailwindCSS v4, Sass, Less, and Stylus preprocessors are no longer supported. The reason for this is that Tailwind now uses LightningCSS under the hood, which does not support these preprocessors. TailwindCSS's long-term goal is to replace the need for such preprocessors and be fully capable on its own.

* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow

## Needed process for hot-reload

Since you compile them separately, they don't affect each other. TailwindCSS watches almost everything by default, except for paths like `node_modules` and files listed in `.gitignore`. Sass, on the other hand, does not watch everything automatically - it only watches your main `.scss` file and any files that are imported into it.

To achieve hot-reload in the browser, you'll need something extra; like Vite, Webpack, or even just a lightweight tool like Browsersync. 

### Browsersync

Since I assume you're making things more complex because you don't want to use a full build tool for some reason, I'll highlight Browsersync as an example solution.

* [`browser-sync`](https://www.npmjs.com/package/browser-sync) - npmjs.com
* [Get started with Browsersync](https://browsersync.io/#install)

```none
npm install -g browser-sync
```

#### Static sites

> If you're only using `.html` files, you˙'ll need to use the server mode. Browsersync will start a mini-server and provide a URL to view your site.

```none
browser-sync start --server --files "css/*.css"
```

#### Dynamic sites

> If you're already running a local server with PHP or similar, you'll need to use the proxy mode. Browsersync will wrap your vhost with a proxy URL to view your site.

```none
browser-sync start --proxy "myproject.dev" --files "css/*.css"
```

#### Solution for you

I assume you're just working with a static site, so I would modify your current `dev` script like this:

**package.json**
```json
{
  "scripts": {
    "sass": "sass --no-source-map src/stylesheets/input.scss dist/temp.css",
    "tailwind": "npx @tailwindcss/cli -i ./src/stylesheets/input.css -o ./dist/output.css",
    "watch:sass": "chokidar 'src/stylesheets/**/*.scss' -c 'npm run sass'",
    "serve": "browser-sync start --server --files 'dist/*.css' 'src/**/*.html'",
    "dev": "npm run sass && concurrently \"npm run watch:sass\" \"npm run tailwind -- --watch\" \"npm run serve\""
  },
}
```

You're now watching the CSS files generated in the dist folder (which works for both Sass and TailwindCSS), and you're also watching your own HTML files in the src folder.

```none
npm run dev
```
