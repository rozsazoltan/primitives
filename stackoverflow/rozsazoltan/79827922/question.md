# Stack Overflow Question 79827922

- Question ID: 79827922
- Title: DaisyUI Navbar is generating scrollbar on fullpage site
- URL: https://stackoverflow.com/questions/79827922/daisyui-navbar-is-generating-scrollbar-on-fullpage-site
- Question author: Alan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Vite v7.2.4, Tailwind v4.1.17 with DaisyUI v5.5.5. I'm trying to create a full page website where the Navbar will be always visible and the section will change. But every time I add a Navbar to the code the scrollbar appear:

![The image of the scrollbar](https://i.sstatic.net/V0hQZvot.png) 

I tried to add `no-scrollbar` to differences parts of the code including the body on index and the div and label inside the navbar.js but the scrollbar persist. 
  
**index.html**
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="stylesheet" href="/src/style.css" />
    <title>FullPage</title>
  </head>
  <body >
    <div id="app" ></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

**main.js**
```js
import './style.css';
import { Navbar } from './components/navbar.js';

const app = document.getElementById('app');

// Insert your navbar
app.innerHTML = `
    ${Navbar()}

    <div class="snap-y snap-mandatory h-screen overflow-y-hidden scroll-smooth no-scrollbar">
        <section class="snap-start h-screen flex items-center justify-center bg-gray-100">
            <h1 class="text-4xl">Home Section</h1>
        </section>
        <section class="snap-start h-screen flex items-center justify-center bg-gray-200">
            <h1 class="text-4xl">About Section</h1>
        </section>
        <section class="snap-start h-screen flex items-center justify-center bg-gray-300">
            <h1 class="text-4xl">Contact Section</h1>
        </section>
    </div>
`;

// ===============================
//  THEME INITIALIZATION LOGIC
// ===============================

// Detect whether user prefers dark mode
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

// Get the theme toggle checkbox
const toggle = document.getElementById("themeToggle");

// Set initial theme on page load
if (prefersDark) {
  document.documentElement.setAttribute("data-theme", "forest");
  toggle.checked = true; // moon icon shows (dark theme)
} else {
  document.documentElement.setAttribute("data-theme", "winter");
  toggle.checked = false; // sun icon shows (light theme)
}

// When user toggles theme
toggle.addEventListener("change", () => {
  if (toggle.checked) {
    document.documentElement.setAttribute("data-theme", "forest");
  } else {
    document.documentElement.setAttribute("data-theme", "winter");
  }
});
```
  
**navbar.js**
```js
export function Navbar() {
  return `
    <div class="navbar bg-base-100 shadow-sm">
      <a class="btn btn-ghost text-xl">daisyUI</a>

      <label class="swap swap-rotate">

        <input id="themeToggle" type="checkbox" class="theme-controller" value="forest" />

        <!-- sun -->
        <svg
          class="swap-off h-10 w-10 fill-current"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24">
          <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
        </svg>

        <!-- moon -->
        <svg
          class="swap-on h-10 w-10 fill-current"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24">
          <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
        </svg>

      </label>
    </div>
  `;
}
```

**style.css**
```css
@import "tailwindcss";

@plugin "daisyui" {
  themes: winter --default, forest --prefersdark; /* Change the theme on the navbar to*/
}

@layer utilities {
    /* Chrome, Safari and Opera */
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }

    .no-scrollbar {
      -ms-overflow-style: none; /* IE and Edge */
      scrollbar-width: none; /* Firefox */
    }
}
```
