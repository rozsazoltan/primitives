# Stack Overflow Question 79901195 — Answers

- Question ID: 79901195
- Question title: How to use tailwind css classes inside WP page content?
- Question URL: https://stackoverflow.com/questions/79901195/how-to-use-tailwind-css-classes-inside-wp-page-content
- Question author: Randy Listrud
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79901209
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79901195/how-to-use-tailwind-css-classes-inside-wp-page-content/79901209#79901209
- Question author: Randy Listrud

### Answer Markdown

### Do not use Play CDN for production

Never use the Play CDN for production. Relying on a server isn't ideal, but there's more to it: Tailwind CSS is a dev tool that generates compiled CSS by analyzing source files; the Play CDN runs this process on every page load, analyzing and generating the same CSS each time. That's bad.

### Use Tailwind CLI or Standalone executables

Instead, set up a Tailwind CLI and add its generated `output.css` to the WordPress `<head>`. You should never load `input.css` in WordPress.
* https://tailwindcss.com/docs/installation/tailwind-cli
* https://github.com/tailwindlabs/tailwindcss/releases
  * [How to use TailwindCSS without Node.js and npm?](https://stackoverflow.com/a/79891577/15167500)
* https://developer.wordpress.org/themes/core-concepts/including-assets

```html
<head>
  <!-- Tailwind compiled CSS -->
  <link rel="stylesheet" href="/path/to/src/output.css">
</head>
```

#### Declare source files

In connection with this, I'll only address [GeneralGrievance's reference](https://stackoverflow.com/questions/79901195/how-to-use-tailwind-css-classes-inside-wp-page-content#comment141001770_79901195). It's a good point that in v3 you needed to specify the source in the `content` parameter, but in v4 (latest version) this isn't necessary due to automatic source detection. Additionally, v4 does not use a `tailwind.config.js` file by default; instead, you can customize or modify sources in a CSS-first configuration. Here are a few links:
* [What's breaking changes from v4](https://stackoverflow.com/a/79383884/15167500)
* [Automatic Source Detection from TailwindCSS v4 (instead of `content` property)](https://stackoverflow.com/a/79424690/15167500)

### The compiled CSS doesn't change when the source file is modified

Now that have clarified installation and usage, can get to the main point:

> However, when I add Tailwind classes inside WP page content (from the block editor), the style doesn't work.

There are two types of "not working" you might be referring to.

#### `--watch` flag

One occurs during development - simply use `watch` mode so that `output.css` is regenerated whenever you modify any file.

```none
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
```

#### Cache management

The other issue involves bypassing the browser's caching mechanism. During development, this can be activated via `DevTools -> Network -> Disable cache`, and it only applies when DevTools is open.

However, this does not solve the production problem. It's important to know that bundlers like Webpack or Vite handle this automatically: whenever a new frontend build is released, the CSS and JS files are assigned new hashes, so their URLs change for the browser. Since the URL changes, the file isn't loaded from cache but fetched again from the server.

Because you're not using a bundler, you need another form of automation, or you have to do this manually using query parameters like `?` to force the browser to fetch the updated file.

```html
<head>
  <!-- Tailwind compiled CSS -->
  <link rel="stylesheet" href="/path/to/src/output.css?v=2026-03-04-233030">
</head>
```

**Note**: _The paths are just examples; of course, replace them with the ones that match your project._
