# Stack Overflow Question 73474335 — Answers

- Question ID: 73474335
- Question title: tailwind.config.js file not being generated
- Question URL: https://stackoverflow.com/questions/73474335/tailwind-config-js-file-not-being-generated
- Question author: B_BISH
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79397505
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/73474335/tailwind-config-js-file-not-being-generated/79397505#79397505
- Question author: B_BISH

### Answer Markdown

### Until TailwindCSS v3

The question pertains to v3. The installation process is correct, but you didn't follow all the steps in the documentation. So after the installation, you still need to run an `init` process to create all the necessary files, including the `tailwind.config.js`.

```
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

* [Install Tailwind with Vite](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v3 Docs

### From TailwindCSS v4

Starting from v4, they aim to simplify the installation and configuration process. The installation becomes easier, requiring only one command. There's no need for the `tailwind.config.js` file. From now on, with the CSS-first configuration, you can customize TailwindCSS directly from a CSS file.

```
npm install tailwindcss @tailwindcss/vite
```

* [Get started with Tailwind CSS using Vite](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v4 Docs
* [Problem installing TailwindCSS with Vite, after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
* [How to upgrade TailwindCSS?](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

In v4, there is still the option to use the legacy JavaScript-based configuration with the @config directive. But if you're not attached to it, it's not mandatory, and you can try the CSS-first configurations, which provide a great experience.

* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Docs
