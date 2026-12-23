# Stack Overflow Question 79455257

- Question ID: 79455257
- Title: My Tailwind CSS does not showing color, boxes or anything. Its just plain
- URL: https://stackoverflow.com/questions/79455257/my-tailwind-css-does-not-showing-color-boxes-or-anything-its-just-plain
- Question author: Aphrodite
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to set up a simple Tailwind CSS project locally. Everything works fine on the Tailwind Playground or if I use:

```html
<script src="https://unpkg.com/@tailwindcss/browser@4"></script>
```

When I do that, the page displays as expected. However, if I remove that script tag and instead include my locally compiled Tailwind file with:
```html
<link href="./output.css" rel="stylesheet">
```

all the styling is lost — the page shows up in Times New Roman with no colors or Tailwind classes applied.

Here's my folder structure and configuration:
```none
📁 project/
├── 📦 package.json
├── ⚙️ tailwind.config.js
├── 📄 index.html
├── 📄 styles.css
├── 📄 output.css
├── 📂 img/
│   └── 🖼️ hfu_logo.svg
```

**index.html**
```html
<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link href="./output.css" rel="stylesheet" />
</head>
<body class="min-h-screen flex flex-col">
  <header class="w-full flex justify-between items-center p-4 bg-gray-200">
    <div class="text-4xl text-left">
      <span class="font-bold">Info</span><span class="font-thin">Kiosk</span>
    </div>
    <img class="w-1/10" src="./img/hfu_logo.svg" alt="HFU_Logo" >
  </header>

  <main class="flex-grow grid grid-cols-4 grid-rows-2 gap-10 p-4">
    <div class="col-span-2 row-span-1 bg-green-700 p-4 text-white text-center rounded-lg">C1</div>
    <div class="col-span-1 row-span-1 bg-green-700 p-4 text-white text-center rounded-lg">C2</div>
    <div class="col-span-1 row-span-1 bg-green-700 p-4 text-white text-center rounded-lg">C3</div>
    <div class="col-span-1 row-span-1 bg-green-700 p-4 text-white text-center rounded-lg">C1</div>
    <div class="col-span-1 row-span-1 bg-green-700 p-4 text-white text-center rounded-lg">C2</div>
    <div class="col-span-2 row-span-1 bg-green-700 p-4 text-white text-center rounded-lg">C3</div>
  </main>

  <footer class="w-full p-4 bg-gray-200 text-center">
    Kleiner Text Mittig
  </footer>
</body>
</html>
```

**styles.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**tailwind.config.js**
```js
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

**package.json**
```json
{
  "name": "infoterminal",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "build": "tailwindcss -i ./styles.css -o ./output.css --watch"
  },
  "devDependencies": {
    "autoprefixer": "^10.4.20",
    "postcss": "^8.5.3",
    "tailwindcss": "^4.0.7"
  }
}
```

I run:
```none
npm install
npm run build
```

And then via VSCode open with Live Server. I just can't get it to run.

I already found a similar question on StackOverflow but sadly this solution does not work for me:

* [Link to stackoverflow question](https://stackoverflow.com/questions/76561155/why-is-my-tailwind-css-not-interpreting-colors) - StackOverflow
* [How it should look](https://i.sstatic.net/7okFMLue.png)
* [How it looks](https://i.sstatic.net/CU7FOS3r.png)

I set up a local Tailwind CSS project following the official documentation.

* I ran `npm install`, created a `styles.css` with the `@tailwind` directives,
* and configured my `tailwind.config.js` to include all `.html` and `.js` files.

After running `npm run build`, I expected my local `output.css` to include all the necessary Tailwind classes so that my page would look the same as it does in the Playground. However, when I opened my `index.html`, all the Tailwind styles were missing-everything was displayed in Times New Roman with no background colors or other styling.
