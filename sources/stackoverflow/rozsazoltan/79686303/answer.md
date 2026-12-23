# Stack Overflow Question 79686303 — Answers

- Question ID: 79686303
- Question title: Navbar works on desktop and iOS but overflows on Android
- Question URL: https://stackoverflow.com/questions/79686303/navbar-works-on-desktop-and-ios-but-overflows-on-android
- Question author: Mohammed Saraf Khan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79686534
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79686303/navbar-works-on-desktop-and-ios-but-overflows-on-android/79686534#79686534
- Question author: Mohammed Saraf Khan

### Answer Markdown

Here I'd like to summarize a few important points, though my answer may not be fully comprehensive.

### Breakpoints

The `@screens` directive was last available in TailwindCSS v2. It became deprecated in v3 and has since been completely removed. In v4, you can add custom breakpoints under the `--breakpoint-*` namespace inside `@theme`.

* [TailwindCSS @screen how to use](https://stackoverflow.com/a/79431283/15167500) - StackOverflow
* [Porting complex custom breakpoint from tailwind.config.js to tailwind.css](https://stackoverflow.com/a/79632078/15167500) - StackOverflow

Please note that by default, TailwindCSS ships with rem-based breakpoints, so you'll need to disable them entirely. This is done by the first line in the following code snippet:

```css
@theme {
  --breakpoint-*: initial; /* disable default rem-based breakpoints */
  --breakpoint-xs: 360px; /* why higher than sm? the order is xs – sm – md – ... */
  --breakpoint-sm: 200px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1560px;
}
```

### Layers

Starting from v4, it's especially important to avoid using unlayered CSS code. I won't repeat myself - instead, I'll refer you to a relevant explanation on Stack Overflow.

* [What is the purpose of the Tailwind @layer directive?](https://stackoverflow.com/a/79558193/15167500) - StackOverflow
* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500) - StackOverflow

```css
@layer base {
  body {
    font-family: 'Poppins', sans-serif;
    margin: 0;
    padding: 0;
    width: 100%;
    min-width: 320px;
    overflow-x: hidden;
  }

  :root {
    font-family: 'system-ui';
    line-height: 1.5;
    font-weight: 400;
    color-scheme: light dark;
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  @media (prefers-color-scheme: light) {
    :root {
      color: #213547;
      background-color:#2c2523 ;
    }
  }

  a {
    font-weight: 500;
    color: #f2f2f6;
    text-decoration: inherit;
  }

  h1 {
    font-size: 3.2em;
    line-height: 1.1;
  }

  button {
    padding: 0.6em 1.2em;
    font-size: 1em;
    font-weight: 500;
    font-family: inherit;
    cursor: pointer;
    transition: all 0.25s ease;
    box-shadow: inset 2px 2px 5px rgba(0,0,0,0.6), inset -2px -2px 5px rgba(255,255,255,0.1);
  }
  button:focus-visible {
    outline: 4px auto -webkit-focus-ring-color;
  }
}
```

### Responsive

While using native `@media` is great, starting from v4 you have the option to reference TailwindCSS breakpoints using the `@variant` directive:

* [How to change the breakpoint at which changelist table becomes stacked?](https://stackoverflow.com/a/79644980/15167500) - StackOverflow

```css
@layer base {
  @variant md {
    .hero-title {
      font-size: 1.5rem;
      text-align: center;
      padding: 0 1rem;
    }
    .hero-image {
      width: 100%;
      height: auto;
    }
    .navbar {
      flex-direction: column;
      align-items: flex-start;
    }
  }
}
```

### Other

The `@extend` directive is also not available in TailwindCSS v4.

The error can't be reproduced with your code snippet. I believe reviewing the v4 syntax listed here and refactoring your code accordingly will help resolve the issue.
