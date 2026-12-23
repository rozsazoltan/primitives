# Stack Overflow Question 79473580

- Question ID: 79473580
- Title: Why tailwindcss is not working properly in nextJs?
- URL: https://stackoverflow.com/questions/79473580/why-tailwindcss-is-not-working-properly-in-nextjs
- Question author: Gunaraj Khatri
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

i have installed new nextjs app along with tailwindcss and postcss.Now tailwindcss is not working properly like for any colors other than black and white are not applied to element suppose here:
```
 <h1 className="text-4xl text-blue-500 font-bold underline bg-white" >
    Hello world!
  </h1>
``` 
from above code ```text-4xl```,``` font-bold```,```` underline ````,```bg-white``` are applied to header but that ``` text-blue-500``` is not applied as i get **black** text by default so except black and white , other colors doesn't seems working. 
This is my **globals.css**
```

@import "tailwindcss";

:root {
  --background: #ffffff; /* Light mode background */
  --foreground: #171717; /* Light mode text */
}

body {
  background-color: var(--background);
  color: var(--foreground);
  font-family: sans-serif; /* Use a valid CSS font */
}

```
**postcss.config.mjs**
```
const config = {
  plugins: ["@tailwindcss/postcss"],
};

export default config;
```
even i tried by adding **tailwind.config.ts** 
```import type { Config } from 'tailwindcss'
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}', // Note the addition of the `app` directory.
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
       
    },
  },
  plugins: [],
} satisfies Config
``` 
``` "devDependencies": {
    "typescript": "^5",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@tailwindcss/postcss": "^4",
    "tailwindcss": "^4",
    "eslint": "^9",
    "eslint-config-next": "15.2.0",
    "@eslint/eslintrc": "^3"
  }
```
But nothing works out , so what is the issue here ?Anyone help me to solve it.
