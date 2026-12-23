# Stack Overflow Question 79814548 — Answers

- Question ID: 79814548
- Question title: Using TailwindCSS v4 in Bun SSR - how can I integrate it?
- Question URL: https://stackoverflow.com/questions/79814548/using-tailwindcss-v4-in-bun-ssr-how-can-i-integrate-it
- Question author: Gabriel Rubio
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79814674
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79814548/using-tailwindcss-v4-in-bun-ssr-how-can-i-integrate-it/79814674#79814674
- Question author: Gabriel Rubio

### Answer Markdown

The package published under the name [`bun-plugin-tailwind`](https://www.npmjs.com/package/bun-plugin-tailwind), although it links to the official TailwindCSS repository and website, **is not an official release**!

* [List of official packages](https://github.com/tailwindlabs/tailwindcss/tree/main/packages)

### Official Bun support may be added in the future

Although there is indeed a PR about creating a Bun plugin, it does not mention that it can be tested under the name `bun-plugin-tailwind`.

* [`tailwindlabs/tailwindcss` PR #16925 - Bun plugin](https://github.com/tailwindlabs/tailwindcss/pull/16295)

### Now use official Tailwind CLI for Bun

Therefore, my point is that it's not worth starting to debug an unofficial release whose author is unknown and which includes invalid repository and homepage links without readme description.

In a GitHub comment, adamhl8 also explains the same thing I was trying to convey - there's no need for `bun-plugin-tailwind`. Instead, follow this with `@tailwindcss/cli` (Tailwind CLI official plugin):
* [`oven-sh/bun` issue #12878 - Bun Bundler: TailwindCSS (comment from adamhl8)](https://github.com/oven-sh/bun/issues/12878#issuecomment-3387122523)

> Just want to share a workaround that might be helpful: Instead of using `bun-plugin-tailwind`, you can bundle/transform your CSS using the _Tailwind CLI_ and import that instead. You will still get the nice development mode/HMR that Bun provides, which I show at the end of this comment.
> 
> Here's a minimal setup to show what I mean:
> ```none
> bun add -D tailwindcss @tailwindcss/cli
> ```
> 
> **src/server.ts**
> ```js
> import index from "./index.html"
> 
> Bun.serve({
>   port: 3000,
>   routes: {
>     "/": index,
>   },
> })
> ```
> 
> **src/global.css**
> ```css
> @import "tailwindcss";
> ```
> 
> **This is the important part.** Note how we're including `./dist.css` and not `./global.css`.
>
> **Note**: _Since TailwindCSS is a development tool that ultimately generates native CSS, your `global.css` will contain TailwindCSS syntax that browsers cannot interpret directly. Therefore, it needs to be compiled into the appropriate `dist.css`. In your project, you should include the generated `dist.css`._ **[ed.]**
> 
> **src/index.html**
> ```html
> <!doctype html>
> <html lang="en">
>   <head>
>     <link rel="stylesheet" href="./dist.css" />
>   </head>
>   <body>
>     <div id="root"></div>
>     <script type="module" src="./index.tsx" /></script>
>   </body>
> </html>
> ```
> 
> **src/index.tsx**
> ```js
> import { createRoot } from "react-dom/client"
> import { App } from "./App"
> 
> createRoot(document.getElementById("root")!).render(<App />)
> `src/App.tsx`
> 
> export function App() {
>   return <span className="text-green-400">Hello World</span>
> }
> ```
> 
> **For dev mode/HMR**, you would first run:
> 
> ```none
> bun tailwindcss --watch -i ./src/global.css -o ./src/dist.css
> ```
> 
> **Note**: _In watch mode (by `--watch`), TailwindCSS monitors all your source files (JSX, TSX, etc.) in real time and tracks the TailwindCSS class names used in them. As soon as it detects a change, it immediately updates the `dist.css` content based on your configuration written in `global.css`, so changes are reflected on both the client and SSR sides._ **[ed.]**
> 
> Then at the same time (in a separate shell), run:
> ```none
> bun run ./src/server.ts
> ```
> 
> In my case, I wanted to create a single binary for a fullstack app using `bun build --compile`, so my build script is just:
> ```none
> bun tailwindcss -i ./src/global.css -o ./src/dist.css
> bun build --compile --outfile=webapp ./src/server.ts
> ```
>
> **Note**: _When building for production, there is no need for watch. Without `--watch`, it generates the appropriate `dist.css` only once, based on the state at the time the command is run._ **[ed.]**

Additionally, starting from TailwindCSS v4, it comes with automatic source detection. It's worth understanding how it works - which files it scans and which it ignores - and how, in a CSS-first configuration, you can manually extend or restrict the list of folders/files in `global.css`.

* [Automatic Source Detection from TailwindCSS v4 (instead of `content` property)](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)
* [New CSS-first configuration option in v4 (`@theme`, etc.) instead of `tailwind.config.js`](https://stackoverflow.com/a/79383770/15167500)
