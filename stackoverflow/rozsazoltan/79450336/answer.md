# Stack Overflow Question 79450336 — Answers

- Question ID: 79450336
- Question title: How can I setup tailwind.config.js with Angular & TailwindCSS v4 application
- Question URL: https://stackoverflow.com/questions/79450336/how-can-i-setup-tailwind-config-js-with-angular-tailwindcss-v4-application
- Question author: komal sai
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79454536
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79450336/how-can-i-setup-tailwind-config-js-with-angular-tailwindcss-v4-application/79454536#79454536
- Question author: komal sai

### Answer Markdown

**TL;DR: Use [`@config`](https://stackoverflow.com/a/79383770/15167500) directive.**

From v4 onwards, the use of the `tailwind.config.js` file has been removed, and CSS-first directives are provided for configuration. The init process, which previously generated this config file by default, has also been discontinued. If you want to use a JS-based config file from v4 onwards, you must create it manually and specify its location in CSS using the `@config` directive so that v4 can find the configuration.

* [Changed `npx tailwindcss` to `npx @tailwindcss/cli`](https://tailwindcss.com/docs/upgrade-guide#using-tailwind-cli) - TailwindCSS v4 Docs
* [Removed `npx tailwindcss init` process](https://stackoverflow.com/questions/79380514/problem-installing-tailwindcss-with-vite-after-npx-tailwindcss-init-p-comman/79380522#79380522) - StackOverflow
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79413059/15167500) - StackOverflow
* [CSS-first configuration instead of `tailwind.config.js`](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Docs
* [Use `@config` directive to legacy JavaScript-config](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Automatic Source Detection](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

### TailwindCSS v4 is backwards compatible with v3

I see that you've created the old v3 legacy JavaScript-based configuration. In v4, this is no longer necessary due to the new CSS-first configuration, but you can still use it by adding an extra `@config` directive if needed.

> ### Using a JavaScript config file
> JavaScript config files are still supported for backward compatibility, but they are no longer detected automatically in v4.
> 
> If you still need to use a JavaScript config file, you can load it explicitly using the @config directive:
> 
> ```
> @config "../../tailwind.config.js";
> ```

* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Update Guide

The configuration setting has changed by default. However, you have the option to declare the location of your `tailwind.config.js` file using a relative path in your default CSS file so you can use it again.

### New configuration option in v4

> **CSS-First Configuration**: Customize and extend the framework directly in CSS instead of JavaScript.

With TailwindCSS v4, you have the option to omit the tailwind.config.js file. You can find many new directives, such as `@theme`, which allows you to declare your custom settings directly in your CSS file, or `@plugin`, which lets you import TailwindCSS v4-compatible plugins directly in your CSS file.

I won't list all the new directives, but you can check them out here:
* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs
