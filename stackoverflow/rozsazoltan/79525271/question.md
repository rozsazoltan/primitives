# Stack Overflow Question 79525271

- Question ID: 79525271
- Title: Styling of HeroUI with NextJS is not working
- URL: https://stackoverflow.com/questions/79525271/styling-of-heroui-with-nextjs-is-not-working
- Question author: Abhishek kamal
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am new to NextJS

    npx create-next-app@latest

It asked me some question to setup:  

[![enter image description here][1]][1]

So I am not using TypeScript. I allowed it to use TailwindCSS.  
Then `npm install` and `npm run dev` was successfully run.


Then I found a UI library for NextJS which I liked it:
[https://www.heroui.com/docs/components/][2]

then I run the command to install HeroUI:

    npx heroui-cli@latest add

It asked me which component to install and I selected only a button component. Installation of HeroUI was successfully done.


So I created a new comoonent to test HeroUI and imprted it inside app/page.js:  
**=> components/UITest.js** looks like:  

    import React from "react";
    import { Button, ButtonGroup } from "@heroui/button";
    const UITest = () => {
      return <Button color="primary">Button</Button>;
    };
    
    export default UITest;


I run again `npm run dev` to see HeroUI button component and I got this view:  
[https://imgur.com/a/NRtPI29][3]  
You can see the actual styling from documentation:  
[https://www.heroui.com/docs/components/button][4]  


**Note:** For your reference, I am sharing you :  

**=> package.json**  

    {
      "name": "herouitest",
      "version": "0.1.0",
      "private": true,
      "scripts": {
        "dev": "next dev --turbopack",
        "build": "next build",
        "start": "next start",
        "lint": "next lint"
      },
      "dependencies": {
        "@heroui/button": "^2.2.16",
        "@heroui/system": "^2.4.12",
        "@heroui/theme": "^2.4.12",
        "framer-motion": "^12.5.0",
        "next": "15.2.3",
        "react": "^19.0.0",
        "react-dom": "^19.0.0"
      },
      "devDependencies": {
        "@tailwindcss/postcss": "^4",
        "tailwindcss": "^4"
      }
    }

**=> tailwind.config.js**  

    const {heroui} = require("@heroui/theme");
    
    /** @type {import('tailwindcss').Config} */
    module.exports = {
      content: [
        "./node_modules/@heroui/theme/dist/components/(button|ripple|spinner).js",
      ],
      theme: {
        extend: {},
      },
      darkMode: "class",
      plugins: [heroui()],
    };
 
**=>app/globals.css**  

    @import "tailwindcss";
    
    :root {
      --background: #ffffff;
      --foreground: #171717;
    }
    
    @theme inline {
      --color-background: var(--background);
      --color-foreground: var(--foreground);
      --font-sans: var(--font-geist-sans);
      --font-mono: var(--font-geist-mono);
    }
    
    @media (prefers-color-scheme: dark) {
      :root {
        --background: #0a0a0a;
        --foreground: #ededed;
      }
    }
    
    body {
      background: var(--background);
      color: var(--foreground);
      font-family: Arial, Helvetica, sans-serif;
    }




So please check, what am I missing, why styling of HeroUI is not working.


  [1]: https://i.sstatic.net/6W7q6WBM.png
  [2]: https://www.heroui.com/docs/components/
  [3]: https://imgur.com/a/NRtPI29
  [4]: https://www.heroui.com/docs/components/button
