# Stack Overflow Question 79633687

- Question ID: 79633687
- Title: Tailwind dark mode not working even after configuring — dark: classes are always active / take preference
- URL: https://stackoverflow.com/questions/79633687/tailwind-dark-mode-not-working-even-after-configuring-dark-classes-are-always
- Question author: Vin
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

TailwindCSS version:
```json
{
  "dependencies": {
    "tailwindcss": "^4.1.3",
  }
}
```

I'm using Tailwind CSS in a React project with the following configuration:

    /** @type {import('tailwindcss').Config} */
    module.exports = {
      darkMode: 'class',
      content: ['./src/**/*.{js,ts,jsx,tsx}'],
      theme: {
        extend: {},
      },
      plugins: [],
    };

In my components, I use dark mode utility classes like this:

    <div className="bg-white text-black dark:bg-black dark:text-white">
      Hello
    </div>

To toggle dark mode
  
    const root = document.documentElement;
    root.classList.toggle('dark', themeMode === 'dark');
    localStorageUtil.setMode(themeMode);

Even when the dark class is not present on the <html> element, the dark: styles (like dark:bg-black) are still applied as if dark mode is always enabled.
