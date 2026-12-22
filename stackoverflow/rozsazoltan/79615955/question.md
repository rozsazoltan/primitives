# Stack Overflow Question 79615955

- Question ID: 79615955
- Title: "Cannot read properties of undefined (reading 'input')" error
- URL: https://stackoverflow.com/questions/79615955/cannot-read-properties-of-undefined-reading-input-error
- Question author: Marco Wagner
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm encountering a build error when running a simple setup using Parcel, Tailwind CSS, and PostCSS. When I run `npm run start`, I get the following error:

```
> frontend@0.0.0 start
> parcel

🚨 Build failed.

@parcel/transformer-postcss: Cannot read properties of undefined (reading 'input')

  TypeError: Cannot read properties of undefined (reading 'input')
      at Comment.toJSON (/home/marco/dev/frontend/node_modules/postcss/lib/node.js:387:40)
      at /home/marco/dev/frontend/node_modules/postcss/lib/node.js:379:22
      at Array.map (<anonymous>)
      at Root.toJSON (/home/marco/dev/frontend/node_modules/postcss/lib/node.js:377:29)
      at Object.transform 
  (/home/marco/dev/frontend/node_modules/@parcel/transformer-postcss/lib/PostCSSTransformer.js:244:21)
      at async Transformation.runTransformer 
  (/home/marco/dev/frontend/node_modules/@parcel/core/lib/Transformation.js:486:5)
      at async Transformation.runPipeline 
  (/home/marco/dev/frontend/node_modules/@parcel/core/lib/Transformation.js:303:36)
      at async Transformation.runPipelines 
  (/home/marco/dev/frontend/node_modules/@parcel/core/lib/Transformation.js:215:16)
      at async Transformation.run 
  (/home/marco/dev/frontend/node_modules/@parcel/core/lib/Transformation.js:143:21)
      at async Child.handleRequest 
  (/home/marco/dev/frontend/node_modules/@parcel/workers/lib/child.js:203:9)
```

It seems to be coming from the PostCSS transformer used by Parcel. I am not sure what is misconfigured because I have loosely followed the [official Tailwind documentation][1]. Here’s the relevant setup:

```css
/* style.css */
@import "tailwindcss";
```


```json
// package.json
{
  "name": "frontend",
  "private": true,
  "version": "0.0.0",
  "source": "src/*.html",
  "scripts": {
    "start": "parcel",
    "build": "npm run clean && parcel build",
    "build:prod": "npm run clean && parcel build --no-source-maps",
    "clean": "rm -rf dist",
    "format": "prettier . --write --config ../.prettierrc.json"
  },
  "prettier": "../.prettierrc.json",
  "devDependencies": {
    "@tailwindcss/postcss": "^4.1.6",
    "parcel": "^2.14.4",
    "postcss": "^8.5.3",
    "prettier": "^3.5.3",
    "tailwindcss": "^4.1.6"
  },
  "dependencies": {
    "alpinejs": "^3.14.9"
  }
}
```

```json
// .postcssrc
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}

```


  [1]: https://tailwindcss.com/docs/installation/framework-guides/parcel
