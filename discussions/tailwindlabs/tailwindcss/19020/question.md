# GitHub Discussion 19020

- Repository: tailwindlabs/tailwindcss
- Discussion number: 19020
- Title: Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?
- Category: Help
- Author: rozsazoltan
- Created (UTC): 2025-09-27T09:06:56Z
- URL: https://github.com/tailwindlabs/tailwindcss/discussions/19020
- Accepted answer: https://github.com/tailwindlabs/tailwindcss/discussions/19020#discussioncomment-14528253
- Saved at (UTC): 2026-12-23T13:47:38Z

## Question Markdown

From TailwindCSS v4 onward, the JS-based configuration is not available by default. However, in the new CSS-first configuration, everything is completely different. The old keys have been removed, and new namespaces have been introduced. There is no concrete mapping showing which old key corresponds to which new namespace. Additionally, the number of documented namespaces is much smaller.

In TailwindCSS v3's JS-based configuration (i.e. in `tailwind.config.js`), there were many configuration options - for example, I could declare a color exclusively for the `text-*` utility (by `textColor` key) or only for the `bg-*` utility (by `backgroundColor` key).
* [TailwindCSS v3: Customizing your theme with `theme.textColor` or `theme.extend.textColor`](https://v3.tailwindcss.com/docs/text-color#customizing-your-theme)
* [TailwindCSS v3: Customizing your theme with `theme.backgroundColor` or `theme.extend.backgroundColor`](https://v3.tailwindcss.com/docs/background-color#customizing-your-theme)

But in the CSS-first documentation, colors can only be declared globally.
* [TailwindCSS v4: Customizing your theme with `--color-*` namespace (not only for `text-*` utility)](https://tailwindcss.com/docs/color#customizing-your-theme)
* [TailwindCSS v4: Customizing your theme with `--color-*` namespace (not only for `bg-*` utility)](https://tailwindcss.com/docs/background-color#customizing-your-theme)

I've discovered, however, that these settings are still available, though there's no concrete list of them in the official v4 CSS-first configuration docs: You can use `--text-color-*` and `--background-color-*` namespaces.

I'm looking for a canonical list that enumerates which namespaces are available by default in TailwindCSS v4's CSS-first configuration.
