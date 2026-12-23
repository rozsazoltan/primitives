# Stack Overflow Question 79632905 — Answers

- Question ID: 79632905
- Question title: Does Tailwindcss v4.1 support Angular v15?
- Question URL: https://stackoverflow.com/questions/79632905/does-tailwindcss-v4-1-support-angular-v15
- Question author: Saiteja Peddi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79633319
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79632905/does-tailwindcss-v4-1-support-angular-v15/79633319#79633319
- Question author: Saiteja Peddi

### Answer Markdown

### Summary

If I wanted to answer the question in the title directly, the short answer would be: no. Based on the `peerDependencies`, this setup was clearly designed only for TailwindCSS v2 and v3.

Accordingly, Angular automatically integrates TailwindCSS when you create a `tailwind.config.js` file - however, starting from v4, this is no longer necessary. Additionally, instead of using the `tailwindcss` package directly, v4 requires the `@tailwindcss/postcss` package to be integrated, which Angular doesn't support internally.

To use TailwindCSS v4, you need to manually declare the integration via Webpack for your CSS files.

### Install TailwindCSS v4 with PostCSS in Angular 15

The TailwindCSS documentation is written for the latest Angular installation. You can specify a different Angular version for installation using the command below. TailwindCSS v4 does not support Sass, Less, or Stylus preprocessors; it aims to replace them with LightningCSS. Therefore, create the project without these preprocessors by using the `--style=css` option.

* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow

```none
npx -p @angular/cli@15 ng new my-project-name --style=css
```

Let's navigate into the selected Angular project that uses CSS styling, and add TailwindCSS using PostCSS.

```none
cd my-project-name
npm install tailwindcss @tailwindcss/postcss postcss --force
```

**./.postcssrc.json**
```json
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

**./src/styles.css**
```css
@import "tailwindcss";
```

If we were to run the project now, we would notice that our PostCSS configuration is not being loaded, and therefore TailwindCSS is not working either. Now need add a custom Webpack configuration and specify that we want to use the PostCSS loader for CSS files.

```none
npm install -D @angular-builders/custom-webpack@15 postcss-loader --force
```

Now let's create our own Webpack config. This will be an additional configuration alongside Angular's default one.

**./extra-webpack.config.js**
```js
module.exports = {
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          'postcss-loader'
        ]
      }
    ]
  }
}
```

And let's add the appropriate builders and the path to the config file in `angular.json`.

**./angular.json**
```json
{
  "projects": {
    "my-project-name": {
      "architect": {
        "build": {
          "builder": "@angular-builders/custom-webpack:browser",
          "options": {
            "customWebpackConfig": {
              "path": "./extra-webpack.config.js"
            },
          },
        },
        "serve": {
          "builder": "@angular-builders/custom-webpack:dev-server",
        }
      }
    }
  }
}
```

**Note**: _So need to modify `architect.build.builder`, `architect.build.options.customWebpackConfig`, and `architect.serve.builder`._

And the installation is complete.
Starting from v4, `tailwind.config.js` is no longer required. From v4 onward, there's no need to declare sources either — they are automatically detected.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

It's also recommended to review most of the breaking changes introduced in this version.

* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow

Start project with local `ng` bin:
```none
npm run start
```

Regarding Angular's modular CSS, this might be a useful question:
* [Use TailwindCSS directives in CSS-module](https://stackoverflow.com/a/79449440/15167500) - StackOverflow
