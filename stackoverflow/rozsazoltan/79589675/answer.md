# Stack Overflow Question 79589675 — Answers

- Question ID: 79589675
- Question title: Tailwind CSS 4.2.2 not working with Ruby on Rails 8.0.2 on old mac
- Question URL: https://stackoverflow.com/questions/79589675/tailwind-css-4-2-2-not-working-with-ruby-on-rails-8-0-2-on-old-mac
- Question author: user30356383
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79590150
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79589675/tailwind-css-4-2-2-not-working-with-ruby-on-rails-8-0-2-on-old-mac/79590150#79590150
- Question author: user30356383

### Answer Markdown

The `ulock_wait2` symbol is only supported starting from macOS 11. It seems that the `tailwindcss-rails` package doesn't include exception handling for older macOS versions or display an error message, so the package simply fails at runtime.

Since the package is open source, you have the option to report the issue or possibly request an alternative from the maintainers for macOS 10. If no workaround is available, then yes - you'll need to upgrade your macOS to at least version 11.

* [`rails/tailwindcss-rails` issues](https://github.com/rails/tailwindcss-rails/issues) - GitHub

### Use Standalone CLI

An alternative solution could be to run TailwindCSS manually and use the resulting compiled CSS in your application.

* [Standalone CLI for TailwindCSS v4](https://tailwindcss.com/blog/standalone-cli) - TailwindCSS Blog

Although the linked page was made for TailwindCSS v3, the Standalone CLI is also available in v4 - only the installation steps are slightly different. The `init` process has been removed; instead, you need to add `@import "tailwindcss";` to your main CSS file.

### Use Tailwind CLI from NPM package

You don't have to use the standalone version directly. If Node.js and NPM are available, you can simply use the TailwindCSS CLI package, which achieves the same result.

* [Get started TailwindCSS with Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli) - TailwindCSS v4 Docs
