# Stack Overflow Question 77443221 — Answers

- Question ID: 77443221
- Question title: Cannot apply unknown utility class `border-border` - the `border-border` class does not exist per TailwindCSS; even if I manually define it as a class
- Question URL: https://stackoverflow.com/questions/77443221/cannot-apply-unknown-utility-class-border-border-the-border-border-class-d
- Question author: Ahammed Nibras
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79485966
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77443221/cannot-apply-unknown-utility-class-border-border-the-border-border-class-d/79485966#79485966
- Question author: Ahammed Nibras

### Answer Markdown

With official TailwindCSS v4 support, the `tailwind.config.js` file can be permanently omitted, as TailwindCSS v4 itself does, shifting primarily to a CSS-first configuration approach. TailwindCSS v4 now organizes styles into layers by default, so any additional custom CSS styles should also be placed within a layer.

* [CSS-first configuration instead of `tailwind.config.js`](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Docs
* [Use `@config` directive to legacy JavaScript-config](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Automatic Source Detection](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

```css
@import "tailwindcss";
```

### Use new CSS-first configuration (recommended)

Use the `@theme` directive to add custom classes.

* [`@theme` directive](https://tailwindcss.com/docs/theme) - TailwindCSS v4 Docs
* [Customizing your theme](https://tailwindcss.com/docs/adding-custom-styles#customizing-your-theme) - TailwindCSS v4 Docs
* [How to setting Tailwind CSS v4 global class?](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Change CSS custom property value depending on theme in Tailwind v4](https://stackoverflow.com/a/79386856/15167500) - StackOverflow

```css
@import "tailwindcss";

@theme {
  --color-border: oklch(0.99 0 0); /* not recommended see below */
}
```
```html
<div class="text-border bg-border">...</div>
```

Or can use undocumented `--border-color-*` namespace (if you want to apply color for only border):

* [Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?](https://github.com/tailwindlabs/tailwindcss/discussions/19020)
* [Undocumented `--border-color-*` namespace](https://stackoverflow.com/a/79666459/15167500)

```css
@import "tailwindcss";

@theme {
  --border-color-border: oklch(0.99 0 0);
}
```
```html
<div class="border-border">...</div>
```

### Use legacy JavaScript-based configuration in v4

If you still want to use the `tailwind.config.js`, specify its relative path in the CSS file using the `@config` directive.

```css
/* ./src/css/style.css */
@import "tailwindcss";
@config "./../../tailwind.config.js";
```

### TailwindCSS v4 with Shadcn - Breaking changes

For TailwindCSS v4:
* [What's breaking changes from v4](https://stackoverflow.com/a/79383884/15167500)

Shadcn officially started supporting v4:
* [How to upgrade your Shadcn project from TailwindCSS v3 to v4](https://ui.shadcn.com/docs/tailwind-v4#upgrade-your-project) - Shadcn Docs
   * **[TailwindCSS upgrade guide](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v3 to v4**
   * **[Shadcn upgrade guide](https://ui.shadcn.com/docs/tailwind-v4#upgrade-your-project) - Shadcn Docs**
   * **[React upgrade guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide#typescript-changes) - React 18 to 19**
   * [Update your dependencies](https://ui.shadcn.com/docs/tailwind-v4#5-update-your-dependencies) - Shadcn Upgrade Guide
   * [Remove `forwardRef`](https://ui.shadcn.com/docs/tailwind-v4#6-remove-forwardref) - Shadcn Upgrade Guide
* [`shadcn-ui/ui` #6585: Known issues](https://github.com/shadcn-ui/ui/issues/6585) - GitHub
