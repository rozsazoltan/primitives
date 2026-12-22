# Stack Overflow Question 79405760 — Answers

- Question ID: 79405760
- Question title: Unable to install Tailwind on Rails 8 App
- Question URL: https://stackoverflow.com/questions/79405760/unable-to-install-tailwind-on-rails-8-app
- Question author: Nikolay Lipovtsev
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79406205
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79405760/unable-to-install-tailwind-on-rails-8-app/79406205#79406205
- Question author: Nikolay Lipovtsev

### Answer Markdown

### Deprecated: @tailwind directive

The `@tailwind` directive will be deprecated starting from v4. Instead, the `@import "tailwindcss"` declaration is introduced. Do not use them together, only `@import "tailwindcss"` will be needed from v4 onward.

* [Removed @tailwind directives](https://tailwindcss.com/docs/upgrade-guide#removed-tailwind-directives) - TailwindCSS v3 to v4

### Default CSS-fist configuration instead of legacy JavaScript-based

> Also probably need to re-evaluate how this is handled in compile_command. It seems like the config option is ignored if the file doesn't exist, so that didn't cause any issues with the upgrade for me.
> <hr>
> 
> Source: [(rails/tailwindcss-rails) #450: TailwindCSS v4 - upgrade experience report](https://github.com/rails/tailwindcss-rails/discussions/450)

Starting from TailwindCSS v4, CSS-first configuration is supported. If you still want to use the legacy JavaScript-based configuration, you can set the configuration file using the [`@config`](https://tailwindcss.com/docs/functions-and-directives#config-directive) CSS directive.
```css
@import "tailwindcss";
@config "../../config/tailwind.config.js";
```

Or you can completely drop the JS-based configuration and use the new CSS directives for individual settings.

* [How to setting Tailwind CSS v4 global class?](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

### TailwindRails suggests upgrade tasks

> Here's a detailed list of what the upgrade task does.
> * Cleans up some things in the generated config/tailwind.config.js.
> * If present, moves `config/postcss.config.js` to the root directory.
> * If present, moves `app/assets/stylesheets/application.tailwind.css` to `app/assets/tailwind/application.css`.
> * Removes unnecessary `stylesheet_link_tag "tailwindcss"` tags from the application layout.
> * Removes references to the Inter font from the application layout.
> * Runs the upstream upgrader (note: requires `npx` to run the one-time upgrade, but highly recommended).

* [Upgrade steps](https://github.com/rails/tailwindcss-rails?tab=readme-ov-file#upgrading-your-application-from-tailwind-v3-to-v4) - TailwindRails how to upgrade TailwindCSS v3 to v4
