# Stack Overflow Question 79863796

- Question ID: 79863796
- Title: How to correctly define next/font in Next.js Pages Router with Tailwind v4's in-css configuration?
- URL: https://stackoverflow.com/questions/79863796/how-to-correctly-define-next-font-in-next-js-pages-router-with-tailwind-v4s-in
- Question author: Qwerty
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have troubles setting up next google fonts to be used with **tailwind v4's** [CSS-first configuration](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration), [fonts](https://tailwindcss.com/docs/theme#relationship-to-utility-classes). Problem is that tailwind defines its classes on the `:root` element, however, the earliest I can define next/font is in the `pages/_app.tsx` file, because it fails in `_document.tsx` *([ticket](https://github.com/vercel/next.js/issues/88832))*, so by the time the tailwind variables get initialized, there is no font variable in the scope.

It doesn't help that the official [Next.js documentation](https://nextjs.org/docs/pages/getting-started/fonts#with-tailwind-css) for this is also wrong, referencing the **App Router** way instead. *([ticket](https://github.com/vercel/next.js/issues/88291))*

See below "--font-inter is not defined".

![Showing "--font-inter is not defined" in the screenshot from devtools](https://i.sstatic.net/wiv8360Y.png)

Unfortunately even if the variable gets defined later, it won't be picked up.

![Showing "--font-inter is not defined" in the screenshot from devtools](https://i.sstatic.net/VCaE2F4t.png)

`src/styles/globals.css` 

```
@import "tailwindcss";

@theme inline {
  --font-sans: var(--font-inter);
  --font-narrow: var(--font-inter-tight);
  --font-mono: var(--font-roboto-mono);
}
```

`src/pages/_app.tsx`

```
import type { AppProps } from "next/app"
import { Inter, Inter_Tight, Roboto_Mono } from "next/font/google"

import "@/styles/globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
})

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div id="App" className={`${inter.variable} ${interTight.variable} ${robotoMono.variable}`}>
      <Component {...pageProps} />
    </div>
  )
}
```

Linked vercel github issues:
- [Docs: Wrong example with app router documentation on pages router with Fonts #88291](https://github.com/vercel/next.js/issues/88291)
- [Docs: Wrong example on Pages router with Fonts in _document.tsx #88832](https://github.com/vercel/next.js/issues/88832)
