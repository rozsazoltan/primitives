# Stack Overflow Question 79615792

- Question ID: 79615792
- Title: Make TailwindCSS V4 not ignore CSS files
- URL: https://stackoverflow.com/questions/79615792/make-tailwindcss-v4-not-ignore-css-files
- Question author: Lvasche
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

## ENVIRONMENT ##
- Next.JS **15.3.2**
- TailwindCSS **^4.1.6**
- PostCSS **^8.5.3**
- @tailwindcss/postcss **^4.1.6**

## DESCRIPTION ##

Recently all my projects were done using `TailwindCSS` together with `.module.css`. Despite **[official recommendations][1]** which states following:
>CSS modules
>Tailwind is compatible with CSS modules and can co-exist with them if you are introducing >Tailwind into a project that already uses them, **but we don't recommend using CSS modules and >Tailwind together if you can avoid it.**

I was using this pair together because I like readability, and putting all classes in one line makes it so hard to read.

___
In latest TW upgrade **(v4.1)** they **[state][2]** that CSS files are no longer automatically detected:
> Which files are scanned
>-
>Tailwind will scan every file in your project for class names, except in the following cases:
>
> - Files that are in your .gitignore file
> - Binary files like images, videos, or zip files
> - **CSS files**
> - Common package manager lock files


Together with this information, they provide us ways how to detect files by **[explicitly registering][3]** files. That's what I tried to do, but still nothing is working.

## CODE ##


**src/app/globals.css:**
```css
@import "tailwindcss";
@source "../";


body, html {
  @apply w-dvw h-dvh;
  @apply p-0 m-0;
}
```

**src/app/layout.tsx:**
```typescript
import "./globals.css";

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode;
}>) {
   return (
      <html lang="en">
         <body>{children}</body>
      </html>
   );
}
```

**src/app/page.tsx:**
```typescript
import s from './page.module.css';

export default function Home() {
  return <main className={s.main}></main>
}
```

**src/app/page.module.css:**
```css
.main {
   @apply w-full h-full bg-slate-700;
}
```

And on output I don't even see that class is being assigned to the element:

[![enter image description here][4]][4]


What's interesting: if I remove `bg-slate-700` and leave just `w-full h-full` - it works and it assigns styles.


  [1]: https://tailwindcss.com/docs/compatibility#css-modules
  [2]: https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned
  [3]: https://tailwindcss.com/docs/detecting-classes-in-source-files#explicitly-registering-sources
  [4]: https://i.sstatic.net/tCRKN9Ny.png
