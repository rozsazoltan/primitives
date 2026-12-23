# Stack Overflow Question 79570791

- Question ID: 79570791
- Title: How to use theme configuration in newer css first approach of Tailwind
- URL: https://stackoverflow.com/questions/79570791/how-to-use-theme-configuration-in-newer-css-first-approach-of-tailwind
- Question author: Balaji Venkatraman
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Starting from Tailwind v4 tailwind.config.ts is not supported/needed. Hence I am migrating v3 config of tailwind.config.ts. The below is existing code using tailwind.config.ts and I want to convert into css-first approach in v4
```ts
const config: Config = {
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        xs: '475px',
      },
      colors: {
        primary: {
          '100': '#FFE8F0',
          DEFAULT: '#EE2B69',
        },
        secondary: '#FBE843',
        black: {
          '100': '#333333',
          '200': '#141413',
          '300': '#7D8087',
          DEFAULT: '#000000',
        },
        white: {
          '100': '#F7F7F7',
          DEFAULT: '#FFFFFF',
        },
      },
      fontFamily: {
        'work-sans': ['var(--font-work-sans)'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        100: '2px 2px 0px 0px rgb(0, 0, 0)',
        200: '2px 2px 0px 2px rgb(0, 0, 0)',
        300: '2px 2px 0px 2px rgb(238, 43, 105)',
      },
    },
  },
};
```
