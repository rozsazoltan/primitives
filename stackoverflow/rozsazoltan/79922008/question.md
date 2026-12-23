# Stack Overflow Question 79922008

- Question ID: 79922008
- Title: How can I use Material UI 7 with Tailwind CSS 4?
- URL: https://stackoverflow.com/questions/79922008/how-can-i-use-material-ui-7-with-tailwind-css-4
- Question author: Karol
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How properly configure Next.js 16 + MUI 7.3.9 + Tailwind 4.2?  
  
**layout.tsx**

```js
import type { Metadata } from "next";
import { Bebas_Neue, Rubik_Mono_One, Ultra } from "next/font/google";
import localFont from "next/font/local";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider } from '@mui/material/styles';
import theme from "@/styles/theme";
import "@/styles/globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: ["400"],
});

const ultra = Ultra({
  variable: "--font-ultra",
  subsets: ["latin"],
  weight: ["400"],
});

const rubikMonoOne = Rubik_Mono_One({
  variable: "--font-rubik-mono-one",
  subsets: ["latin"],
  weight: ["400"],
});

const nikeFuturaND = localFont({
  src: "../fonts/NikeFuturaND.ttf",
  variable: "--font-nike-futura-nd",
});

export const metadata: Metadata = {
  title: "Starter App",
  description: "Our custom starter app for Next.js",
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

function RootLayout(props: RootLayoutProps) {
  const { children } = props;

  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${ultra.variable} ${rubikMonoOne.variable} ${nikeFuturaND.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

export default RootLayout;
```

**page.tsx**
```js
import Image from "next/image";
import { Button } from "@mui/material";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <h1 className="font-sans text-red-500 text-7xl">Font sans</h1>
        <h1 className="font-serif text-yellow-500 text-7xl">Font serif</h1>
        <h1 className="font-mono text-green-500 text-7xl">Font mono</h1>
        <h1 className="font-display text-blue-500 text-7xl">Font display</h1>

        <div className="text-white">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. A accusantium ad, aperiam error,
          esse facilis magnam minus molestiae nihil nulla repudiandae ullam! Ad alias corporis
          fugiat incidunt inventore modi officiis sit suscipit! Accusantium adipisci aspernatur
          commodi corporis delectus dolores dolorum eius eligendi eos eum, illum in inventore iusto
          laborum, libero maxime minus modi nam necessitatibus numquam officia placeat quaerat
          quisquam quo, recusandae repellendus tempora tenetur voluptas voluptatem voluptatibus!
          Accusantium architecto, eveniet impedit magnam nesciunt omnis quaerat ut. Accusamus amet
          blanditiis corporis, dolorem doloremque facilis fugit inventore magnam maxime molestiae
          obcaecati optio porro recusandae reiciendis sed similique sit temporibus, velit vero
          voluptatem? Aliquid dignissimos ducimus eligendi, eos facilis hic incidunt libero magni,
          maxime minima necessitatibus nostrum officia omnis quo reprehenderit voluptates.
        </div>

        <Button className="text-3xl text-purple-500 p-8 border-4 border-red-500">
          ZZZ
        </Button>
      </main>
    </div>
  );
}
```

**theme.ts**
```js
"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  modularCssLayers: true,
  typography: {
    fontFamily: "var(--font-sans), sans-serif",
  },
});

export default theme;
```

**globals.css**
```css
@import "tailwindcss";

@theme inline {
  --font-sans: var(--font-bebas-neue);
  --font-serif: var(--font-ultra);
  --font-mono: var(--font-rubik-mono-one);
  --font-display: var(--font-nike-futura-nd);
}
```

### Problem

In generated output from `global.css` I got:

```css
/* ... */

button, input, select, optgroup, textarea, ::file-selector-button {
  font: inherit;
  font-feature-settings: inherit;
  font-variation-settings: inherit;
  letter-spacing: inherit;
  color: inherit;
  border-radius: 0;
  background-color: transparent;
  opacity: 1;
}

/* ... */
```

But the button on `page.tsx` has rounded corners. Why?

If I add `@layer theme, base, mui, components, utilities;` in my `globals.css` and `<AppRouterCacheProvider options={{ enableCssLayer: true }}>` I see rounded corners for a few milliseconds, and then they are replaced by `border-radius: 0`.
