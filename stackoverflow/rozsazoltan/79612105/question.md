# Stack Overflow Question 79612105

- Question ID: 79612105
- Title: TailwindCSS is not rendering in Next JS
- URL: https://stackoverflow.com/questions/79612105/tailwindcss-is-not-rendering-in-next-js
- Question author: Hirdesh prajapati
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Can anyone help me with the NextJS and TailwindCSS setup? I've tried everything and ask LLMs but weren't helpful.

I have setup the TailwindCSS perfectly and there is nothing wrong.

This is my postcss.config.mjs:
   ```
const config = {
  plugins: {
    "@tailwindcss/postcss": {
      config:"./config.tailwind.js"
    },
  },    
};

export default config;
```

This is my config.tailwind.js:

```
/** @type {import('tailwindcss').Config} */
    module.exports = {
      content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
      ],
      theme: {
        extend: {
          fontFamily:{

            inter: ["Inter","sans-serif"],
          },
         colors: {
            "black-100": "#2B2C35",
            "primary-blue": {
              DEFAULT: "#2B59FF",
              100: "#F5F8FF",
             },
            "secondary-orange": "#f79761",
            "light-white": {
              DEFAULT: "rgba(59,60,152,0.03)",
              100: "rgba(59,60,152,0.02)",
            },

            // Add more custom colors here
          },
          backgroundImage: {
            "hero-bg": "url('/hero-bg.png')", // or SVG or pattern
          },
        },
      },
      plugins: [],
   };
```

I have globals.css like

```
@import "tailwindcss";

.hero {
  @apply flex xl:flex-row flex-col gap-5 relative z-0 max-w-[1440px] mx-auto items-center justify-center;
}

.hero__title {
  @apply 2xl:text-[72px] sm:text-[64px] text-[50px] font-extrabold;
}

.hero__subtitle {
  @apply text-[27px] text-black-100 font-light mt-5;
}
```

and I have Hero.tsx

```
import Image from 'next/image';

import React from 'react';

const Hero = () => {
  return (
    <div className='hero'>
      <div className="flex-1 pt-36 padding-x text-center">
        <h1 className="hero__title">
          Find, book, or rent a car - quickly and easily!
        </h1>
        <p className='hero__subtitle'>
          Strimeline your car rental experience with our effortless looking process
        </p>
      </div>
    </div>
  );
}

export default Hero;
```

where it's then being imported to page.tsx and through that using children prop layout.tsx is consuming it where the globals.css is linked so TailwindCSS should have rendered but in the screen all I could see is h1 and p tag stylings but no TailwindCSS style application. Can any one help me

[Output Screen][1]


  [1]: https://i.sstatic.net/v8TWXPUo.png
