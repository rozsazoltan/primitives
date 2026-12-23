# Stack Overflow Question 79399489

- Question ID: 79399489
- Title: Laravel Mix don't build with Tailwind v4
- URL: https://stackoverflow.com/questions/79399489/laravel-mix-dont-build-with-tailwind-v4
- Question author: Martin Paul
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

When I use Laravel Mix with the `mix watch` command, changes in an imported `scss` file do not cause a rebuild if I include TailwindCSS

**app.scss**
```css
@forward "tailwindcss";
@forward 'test.scss';
    
body {
  // background-color: black; // build works with this change
}
```

**test.scss**
```css
body {
  background-color: black; // build does not work with this change
}
```

**webpack.mix.js**
```js
const mix = require('laravel-mix');
const path = require('path');

mix.setPublicPath(path.resolve( "./" ))

mix.options({
  postCss: [
    require('@tailwindcss/postcss'),
    require('autoprefixer'),
  ],
})
  .sass('assets/styles/app.scss', 'assets/build')
  .js("assets/scripts/app.js", "assets/build")
```
    
If `@forward tailwindcss;` is removed, changes in `test.scss` cause a code rebuild.

**package.json**
```json
{
  "scripts": {
    "dev": "npm run json-to-scss && mix",
    "watch": "npm run json-to-scss && mix watch",
    "prod": "npm run json-to-scss && mix --production",
    "json-to-scss": "json-to-scss ./data.json ./assets/styles/core/data.scss"
  },
  "devDependencies": {
    "autoprefixer": "^10.4.20",
    "browser-sync": "^3.0.3",
    "browser-sync-webpack-plugin": "^2.3.0",
    "laravel-mix": "^6.0.49",
    "postcss": "^8.5.1",
    "resolve-url-loader": "^5.0.0",
    "sass": "^1.83.4",
    "sass-loader": "^12.6.0",
    "tailwindcss": "^4.0.0"
  },
  "dependencies": {
    "@tailwindcss/postcss": "^4.0.0",
    "gsap": "^3.12.7",
    "headroom.js": "^0.12.0",
    "json-to-scss": "^1.6.2",
    "lenis": "^1.1.20",
    "uniqid": "^5.4.0"
  }
}
```
