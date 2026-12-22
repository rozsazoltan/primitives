# Stack Overflow Question 79714517 — Answers

- Question ID: 79714517
- Question title: Tailwind doesnt apply on my Next JS 15 app
- Question URL: https://stackoverflow.com/questions/79714517/tailwind-doesnt-apply-on-my-next-js-15-app
- Question author: Gritcu Bogdan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79714911
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79714517/tailwind-doesnt-apply-on-my-next-js-15-app/79714911#79714911
- Question author: Gritcu Bogdan

### Answer Markdown

You're using TailwindCSS v4, which is the latest version of TailwindCSS since January 2025. Unfortunately, many earlier unofficial guides have become outdated due to several - otherwise great - breaking changes introduced in this version.

### TailwindCSS v3

Those older guides are specific to v3, so you can only follow them if you install TailwindCSS v3 specifically.

```none
npm uninstall @tailwindcss/postcss
npm install tailwindcss@3 postcss autoprefixer
```

### TailwindCSS v4

Instead, I recommend getting familiar with v4's proper Next.js integration through the official documentation - it's much easier now.

* [How to install TailwindCSS v4 with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [Tailwind CSS v4: more packages and new Vite support](https://rozsazoltan.vercel.app/blog/2025-05-20-tailwind-css-v4-separated-packages)

```none
npm uninstall autoprefixer
npm install tailwindcss @tailwindcss/postcss postcss
```

Specifically in your case, you've already installed the `tailwindcss` and `@tailwindcss/postcss` packages. Rename your `postcss.config.js` to `postcss.config.mjs` and replace its content with a new ES6-based version, like this:

* [Invalid PostCSS Plugin found using TailwindCSS 4](https://stackoverflow.com/a/79676077/15167500)

**postcss.config.mjs**
```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

As of v4, the `tailwind.config.js` file is no longer used (remove `tailwind.config.js`) - all configuration is now done in the CSS-first setup.

* [How to switch to a CSS-first configuration in Tailwind CSS v4 and above](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration#what-is-the-css-first-configuration)

The `content` property has been completely removed and replaced by automatic source detection.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

The `theme.extend` section now looks like this in CSS-first mode, inside the `globals.css` file.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500)
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500)
* [New import, end of `@tailwind`](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration#new-import-end-of-tailwind)
* [Customize theme](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration#customize-theme)
* [Dark mode](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration#dark-mode)

Also, note that `@tailwind` directives are no longer used in `globals.css` - instead, you should use `@import "tailwindcss";`. Like this:

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500)

**globals.css**
```css
@import "tailwindcss";

@theme {
  --font-kollektiv: 'Kollektif', 'sans-serif';
  --animate-border-pulse-red: borderPulseRed 1.5s infinite;

  @keyframes borderPulseRed {
    0%, 100% {
      border-color: #fee2e2;
    }
    50% {
      border-color: #ef4444;
    }
  }
}

@layer utilities {
  .dark {
    @apply dark:bg-background dark:text-foreground;
  }

  .dark * {
    @apply dark:border-border dark:outline-ring/50;
  }

  .navbar_ul {
    @apply flex items-center gap-6 ml-6 text-lg font-semibold text-gray-700 transition-all duration-500;
  }

  .footer_section {
    @apply flex items-center justify-around gap-4 px-2 py-4 bg-[#1E1E1E];
  }

  .animate-float {
    animation: float 4s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  .link-hover-effect {
    color: #d1d5db; /* Tailwind's text-gray-300 */
    transition-property: color, transform, text-decoration;
    transition-duration: 300ms;
  }

  .link-hover-effect:hover {
    color: #fff; /* Tailwind's text-white */
    text-decoration: underline;
    text-underline-offset: 4px;
    transform: scale(1.05);
  }


  .nav-underline {
    @apply relative cursor-pointer;
  }

  .nav-underline::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(to right, #0d9488, #2563eb); /* teal-600 to blue-600 */
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }

  .nav-underline:hover::after {
    transform: scaleX(1);
  }


  .navbar_ul > li {
    @apply relative cursor-pointer;
  }

  .navbar_ul > li::after {
    content: '';
    display: block;
    height: 2px;
    background-color: #60a5fa;
    transform: scaleX(0);
    transition: transform 0.3s;
    transform-origin: left;
  }

  .navbar_ul > li:hover::after {
    transform: scaleX(1);
  }
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```
