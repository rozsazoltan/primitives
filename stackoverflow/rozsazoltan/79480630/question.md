# Stack Overflow Question 79480630

- Question ID: 79480630
- Title: How do I properly integrate Tailwind CSS with PostCSS in a Vite + React project?
- URL: https://stackoverflow.com/questions/79480630/how-do-i-properly-integrate-tailwind-css-with-postcss-in-a-vite-react-project
- Question author: Daniel Giathi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to set up Tailwind CSS with PostCSS in a React + Vite project, but I get the following error when running the dev server:

    npm run dev
    
    > react-challenge@0.0.0 dev
    > vite
    
    failed to load config from E:\hp\Task\React-challenge\vite.config.js
    error when starting dev server:
    Error: It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin. The PostCSS plugin has moved to a separate package, so to continue using Tailwind CSS with PostCSS you'll need to install `@tailwindcss/postcss` and update your PostCSS configuration.

I have tried reinstalling dependencies, but the error persists.

**Setup**

vite.config.js

    import { defineConfig } from "vite";
    import react from "@vitejs/plugin-react";
    import tailwindcss from "tailwindcss";
    import autoprefixer from "autoprefixer";
    
    export default defineConfig({
      plugins: [react()],
      css: {
        postcss: {
          plugins: [tailwindcss(), autoprefixer()],
        },
      },
    });

tailwind.config.js

    module.exports = {
      darkMode: "class",
      content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
      theme: {
        extend: {},
      },
      plugins: [],
    };

postcss.config.js

    import tailwindcss from "tailwindcss";
    import autoprefixer from "autoprefixer";
    
    export default {
      plugins: [tailwindcss, autoprefixer],
    };

**What I expected**

I expected the Vite dev server to start normally with Tailwind CSS processing enabled.

What I tried
 1. Reinstalled tailwindcss and postcss 
 2. Restarted the Vite dev server
 3. Verified configuration files

**Question**

What is the correct way to configure Tailwind CSS with PostCSS in a Vite + React project, given the recent changes in Tailwind’s PostCSS plugin setup?

**Specifically:**
 - Is @tailwindcss/postcss required in this setup? 
 - Should Tailwind be configured inside vite.config.js, or only via postcss.config.js? 
 - What is the correct minimal configuration for Vite + React + Tailwind (latest version)?
