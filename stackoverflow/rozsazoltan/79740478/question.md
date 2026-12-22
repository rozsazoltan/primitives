# Stack Overflow Question 79740478

- Question ID: 79740478
- Title: TailwindCSS custom color not working in Next.js
- URL: https://stackoverflow.com/questions/79740478/tailwindcss-custom-color-not-working-in-next-js
- Question author: Sophie L.
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've copied directly from the [document][1], but the color is still not showing up. I'm using Tailwind v4 with Next.js.

In my `global.css`:
```
@import "tailwindcss";
@theme {
  --color-bermuda: #78dcca;
}
```
In my `layout.jsx`:
```
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en"> 
      <body className="bg-bermuda">    // <--------- here
        <Navbar />
        <div className="px-12">{children}</div>
      </body>
    </html>
  );
}
```

My `postcss.config.mjs`:

```
const config = {
  plugins: ["@tailwindcss/postcss"],
};

export default config;
```

Additionally, it doesn't look like the color is being picked up by tailwind inside the `css` file (usually it's represented by a non-white color):

 [![the color is shown as complete white][2]][2]

Please help, thank you!


  [1]: https://tailwindcss.com/docs/colors
  [2]: https://i.sstatic.net/7o0xHu4e.jpg
