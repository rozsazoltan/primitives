# Stack Overflow Question 79757270

- Question ID: 79757270
- Title: How to enable globally smooth color transition for dark mode toggle in Tailwind CSS v4.1?
- URL: https://stackoverflow.com/questions/79757270/how-to-enable-globally-smooth-color-transition-for-dark-mode-toggle-in-tailwind
- Question author: DevWebTk
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I’m building a simple dark mode toggle using Tailwind CSS v4.1.
The dark mode switching itself works fine, but the transition effect doesn’t apply — the colors switch instantly instead of fading smoothly.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.addEventListener("DOMContentLoaded", () => {
      const darkModeSwitch = document.getElementById("dark-mode-switch");
      const html = document.documentElement;

      // Load saved theme
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "dark") {
        html.setAttribute("data-theme", "dark");
        darkModeSwitch.checked = true;
      } else {
        html.setAttribute("data-theme", "light");
        darkModeSwitch.checked = false;
      }

      // Toggle theme
      darkModeSwitch.addEventListener("change", () => {
        if (darkModeSwitch.checked) {
          html.setAttribute("data-theme", "dark");
          localStorage.setItem("theme", "dark");
        } else {
          html.setAttribute("data-theme", "light");
          localStorage.setItem("theme", "light");
        }
      });
    });

<!-- language: lang-html -->

    <html lang="en" class="transition-colors duration-500 ease-linear">
      <head>
        <script src="https://unpkg.com/@tailwindcss/browser"></script>
      </head>
      <body class="bg-gray-500 dark:bg-gray-800">
        <div class="flex h-[100vh] flex-col items-center justify-center gap-3">
          <div class="flex flex-col items-center gap-3 text-2xl font-[300] text-black dark:text-white">
            <label for="dark-mode-switch">Click To Switch</label>
            <input type="checkbox" id="dark-mode-switch" class="size-10" />
          </div>
          <div class="size-96 bg-gray-400 dark:bg-blue-900"></div>
        </div>
      </body>
    </html>

<!-- end snippet -->

In my input.css, I added custom spacing like this:
```css
@import "tailwindcss";
@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
```

Tailwind Setup:

- Tailwind CSS version: 4.1
- Installation: using CLI
- Browser: Google Chrome 139.0.7258.155
- Dark mode strategy: Default class mode

What I’ve Tried:

- Added `transition-colours duration-500 ease-linear` on `<html>` tag.
- Tried adding `transition-colours` to `<body>` and other elements.
- Verified Tailwind is compiling correctly (dark mode works).
- But the colors still switch instantly with no smooth transition.

Question:

How can I enable a globally smooth background/text color transition when toggling dark mode in Tailwind CSS v4.1?

Do I need to adjust my dark: configuration, or is there a better way to apply transition colors globally for dark mode toggles?
