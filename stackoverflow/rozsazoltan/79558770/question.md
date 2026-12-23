# Stack Overflow Question 79558770

- Question ID: 79558770
- Title: Adding Custom Font from local to Next.js 15 and Tailwind CSS 4
- URL: https://stackoverflow.com/questions/79558770/adding-custom-font-from-local-to-next-js-15-and-tailwind-css-4
- Question author: user30123003
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Hello I'm trying to add a local font that I've downloaded to my Next.js project but I'm having trouble loading it in my project.

**./src/app/layout.tsx**
```js
import localFont from 'next/font/local'

const dinround = localFont({
  src: [
    {
      path: '../../public/fonts/DIN Round Pro/dinroundpro.otf'
    }
  ],
  variable: '--font-dinround'
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${dinround.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

In the Next.js docs it says to add the variables to the `tailwind.config.js` file but for TailwindCSS v4 there isn't a config file anymore. There's a `postcss.config.mjs` file but I don't think that's the same thing, So I assumed I do it in my `globals.css` file. 

**./src/styles/globals.css**
```js
@import "tailwindcss";

@plugin "daisyui" {
  themes: light --default, dark;
  root: ":root";
  logs: true;
}

@theme {
  /* ... */
}
```

So I'm unsure of how to add the variables that I added to the `layout.tsx` file in my TailwindCSS config file to use throughout my app. 
