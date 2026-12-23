# Stack Overflow Question 79832150 — Answers

- Question ID: 79832150
- Question title: Light Mode Flash (in dark mode) On Reload Page
- Question URL: https://stackoverflow.com/questions/79832150/light-mode-flash-in-dark-mode-on-reload-page
- Question author: Samuel Franklin
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79832376
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79832150/light-mode-flash-in-dark-mode-on-reload-page/79832376#79832376
- Question author: Samuel Franklin

### Answer Markdown

Although [Abdulla Nilam mentioned the correct answer - that the issue was caused by using the Tailwind Play CDN](https://stackoverflow.com/a/79832282/15167500) - I suggest that even though you've solved the problem, **you should still avoid using the Play CDN**.

> Use the Play CDN to try Tailwind right in the browser without any build step. **The Play CDN is designed for development purposes only, and is not intended for production**. ([reference](https://tailwindcss.com/docs/installation/play-cdn))

* [Why stop using Play CDN for production](https://stackoverflow.com/a/79772442/15167500)

TailwindCSS is a development tool. The Play CDN exists solely for creating quick reproductions, but it's absolutely the wrong approach to use it in a real production application:
* If the CDN becomes unavailable (for example, Cloudflare recently had an incident), your app will go down until it comes back (potentially for several hours).
* On every load, the Tailwind engine unnecessarily rebuilds the exact same CSS that it already built the previous 1000, 2000, 3000 times - completely wasted work.

If you don't have the option to ship a frontend with PostCSS or Vite, then simply use the Tailwind CLI solution. During development, with watch mode, it updates the CSS files instantly just like the Play CDN would. But in production, you only need to deliver the final compiled CSS without Tailwind itself, sparing your website from loading Tailwind unnecessarily.

* [How to install Tailwind CSS v4 with CLI](https://tailwindcss.com/docs/installation/tailwind-cli)
* [How to install Tailwind CSS v3 with CLI](https://v3.tailwindcss.com/docs/installation)

You don't have the option to use Node.js and npm? No problem. They provide executable-based CLI solutions for Windows, macOS, and Linux as well.

* [How to install Tailwind CSS with CLI by Standalone executables](https://rozsazoltan.vercel.app/docs/tailwindcss/installation/plugin-guides/cli/standalone)

Here you can choose the version by downloading the appropriate executable. The documentation points to the latest version (that is, v4). If you need v3, download the executable from the corresponding release.

* [Using Tailwind CSS v4 with Standalone](https://stackoverflow.com/a/79423569/15167500)
* [Why the `init` process doesn't exist for the latest Tailwind Standalone, according to the 2021 blog post, based](https://stackoverflow.com/a/79417968/15167500)
* [Guide for TailwindCSS v4 Standalone (executables)](https://stackoverflow.com/a/79805223/15167500)
