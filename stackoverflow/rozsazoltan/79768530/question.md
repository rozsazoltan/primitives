# Stack Overflow Question 79768530

- Question ID: 79768530
- Title: Dark/light mode transition causes custom text colors to flicker after transition ends
- URL: https://stackoverflow.com/questions/79768530/dark-light-mode-transition-causes-custom-text-colors-to-flicker-after-transition
- Question author: Leo204_LKY
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I’m building a personal blog with Astro + Tailwind CSS and I successfully implemented a dark/light theme toggle.

After that, I wanted to add smooth transition animations between themes. To avoid transitions affecting all elements permanently, I created a temporary class `theme-transition` that I add to the `<body>` during theme switching and remove after 500ms:

```css
.theme-transition {
  @apply transition-colors duration-500;
}
```

This works partially, but I’ve noticed a strange issue:

If I don’t manually set base colors on the `<body>` (`bg-white dark:bg-black text-black dark:text-white`), the animation doesn’t work properly. After adding those, most elements transition smoothly.

However, elements with custom Tailwind text colors (e.g., `text-gray-900 dark:text-gray-100`) don’t animate smoothly. Instead, they stay in the old color and then instantly jump to the new color after other elements have finished animating.

I confirmed that the transition class itself works, because if I keep `.theme-transition` permanently on `<body>` (instead of removing it after 500ms), those elements do animate — but still lag behind the others.

```css
/* global.css */
@import 'tailwindcss';
@import 'bootstrap-icons';

@custom-variant dark (&:where(.dark, .dark *));

/* Theme transition animations */

.theme-transition {
  @apply !transition-colors !duration-500;
}
```

* [Minimal Reproducible Example GIF](https://i.sstatic.net/0kr8BJAC.gif)

**What I tried:**

1. Adding `bg-white dark:bg-black text-black dark:text-white` to `<body>` → fixes most elements, but not custom colors.
2. Keeping `.theme-transition` permanently on `<body>` → custom-colored elements animate, but still lag.
3. Using `!` prefix in Tailwind (`@apply !transition-colors !duration-500`) → no effect.
4. Adding
   ```css
   .theme-transition * {  
     @apply !transition-colors !duration-500;  
   }
   ```
   → still no effect.
5. Searching on Bing → no similar issue found.


Why can't elements with custom text colors (`text-gray-900 dark:text-gray-100`) animate in sync with other elements? How can this issue be fixed so all elements transition smoothly and synchronously when switching themes?

Versions of my tool:
- Astro - v5.13.7
- yarn - 1.22.2
- Node.js - v22.18.0
- Tailwind CSS - 4.1.11

I tried to replace unlayered CSS (`.theme-transition`) to Tailwind `@layer` suggested by [this answer](https://stackoverflow.com/a/79768550/31518130) and removed theme-transition class:
```css
@layer theme {
  * {
    transition-property:
      color, background-color, border-color, outline-color,
      text-decoration-color, fill, stroke;
    transition-timing-function: ease;
    transition-duration: 500ms;
  }
}
```

Causes even stranger animations. For example:
  - I have a button with `transition-colors duration-200`. When I hover over the button, its background color changes smoothly in 200ms as expected, but the text color now takes 500ms to change, which makes the animation look inconsistent.
  - [Animation of my 404 page](https://i.sstatic.net/Z4rOPlSm.gif)
    - The large background "404" text transitions very slowly at first, then suddenly speeds up and snaps to the final color.
    - The description text below (`Can't find the page you are looking for...`) initially transitions to the target color, but then quickly flashes back to the original color before rapidly transitioning again to the final color.

I also deleted the file `tailwind.config.ts`, since it is useless as I didn't explicitly imported it in Tailwind v4.

### Reproduction

I added a reproduction without Astro:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const localStorage = {
      items: {},
      setItem: (key, value) => localStorage.items[key] = value,
      getItem: (key) => localStorage.items[key]
    }

    const select = document.getElementById('theme-select');
    if (select) {
      try { select.value = JSON.parse(localStorage.getItem('theme') ?? '"light"'); }
      catch { localStorage.removeItem('theme'); }

      let timeoutId = null;
      const apply = (theme) => {
        const root = document.documentElement;
        const body = document.body;
        body.classList.add('theme-transition');

        if (theme === 'dark') {
          root.classList.add('dark');
          root.style.colorScheme = 'dark';
          localStorage.setItem('theme', JSON.stringify('dark'));
        } else if (theme === 'light') {
          root.classList.remove('dark');
          root.style.colorScheme = 'light';
          localStorage.setItem('theme', JSON.stringify('light'));
        } else { // auto
          const preferDark = matchMedia('(prefers-color-scheme: dark)').matches;
          root.classList.toggle('dark', preferDark);
          root.style.colorScheme = preferDark ? 'dark' : 'light';
          localStorage.setItem('theme', JSON.stringify('auto'));
        }

        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => body.classList.remove('theme-transition'), 500);
      };

      select.addEventListener('change', (e) => apply(e.target.value));
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (JSON.parse(localStorage.getItem('theme') ?? '"auto"') === 'auto') apply('auto');
      });
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));

    @layer theme {
      * {
        transition-property:
          color, background-color, border-color, outline-color,
          text-decoration-color, fill, stroke;
        transition-timing-function: ease;
        transition-duration: 500ms;
      }
    }
    </style>

    <body class="bg-white text-black dark:bg-black dark:text-white">
      <label>
        Theme:
        <select id="theme-select" class="dark:bg-white dark:text-black">
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
      
      <main id="main-content">
        <div class="text-gray-900 dark:text-gray-100">
          This text has wrong transition animation.
        </div>
        <div>This text is correct.</div>
      </main>
    </body>

<!-- end snippet -->
