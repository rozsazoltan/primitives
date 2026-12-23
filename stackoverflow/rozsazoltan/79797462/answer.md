# Stack Overflow Question 79797462 — Answers

- Question ID: 79797462
- Question title: How to properly configure Tailwind v4 with @tailwindcss/vite in a monorepo for shared UI components?
- Question URL: https://stackoverflow.com/questions/79797462/how-to-properly-configure-tailwind-v4-with-tailwindcss-vite-in-a-monorepo-for-s
- Question author: Amin
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79797567
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79797462/how-to-properly-configure-tailwind-v4-with-tailwindcss-vite-in-a-monorepo-for-s/79797567#79797567
- Question author: Amin

### Answer Markdown

Don't declare Tailwind CSS inside the UI package. You should never ship TailwindCSS or any generated CSS with a package. It must be built individually in each project.

So, make sure you have a Tailwind configuration and installation in both `web-admin` and `web-panel`.

You can create a shared configuration in the `ui` package if you want, and import or reference it from both projects. Structure the `ui` package in a way that it's not tailored only for your current setup, but can also be reused later in a third project, and so on.

So, in the ui package, you should only set up the configuration:

**ui/src/assets/tailwind.css**
```css
@source "./../components";

@theme {
  --color-ui: #ccc;
}
```

which you can later import into your two projects:

**web-admin/src/globals.css** and **web-panel/src/globals.css** 
```css
@import "tailwindcss";
@import "@ui/assets/tailwind.css";
```

**Note**: _Although I wouldn't add the alias `'@ui': path.resolve(__dirname, '../../packages/ui/src')` directly in the projects, I would instead make the `ui` package behave like a real UI package. That way, I could reference it within the monorepo as something like `ui/tailwind.css`, or similar._

Now can use `--color-ui` as `bg-ui` or `text-ui`, in your projects:

**web-admin/src/components/Home.vue**
```html
<template>
  <div class="bg-ui">Hello World</div>
</template>
```

However, because of the `@source` declaration, when building the `web-admin` and `web-panel` projects, the styles from the `ui` package components are also compiled. Unfortunately, unused files cannot be filtered out in this setup.

For example, ShadCN (which distributes components in a similar way) solves this issue by providing separate imports for each component. This means it doesn't set `@source` to the entire folder, but instead defines, on a per-project basis, exactly which component files are used - allowing TailwindCSS to scan only those specific files.

DaisyUI, on the other hand, takes a different approach - it ships utilities instead of components. This way, each project builds its own components individually, ensuring that not all styles end up in the generated CSS.

There's no established best practice for this - you'll need to decide and design the approach that best fits your needs and preferences.

Related:
* [Tailwind CSS not applying in Turborepo monorepo with shared tailwind-config package and UI component library and storybook](https://stackoverflow.com/a/79736453/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

> So you have a `@repo/ui` package with components, and you will reference those components in `@repo/project`; then `@repo/project` will handle automatically generating the CSS. To do this, you need to properly reference `@repo/ui` with `@source`, which you can do in two ways:
> * Option 1: In `@repo/project`'s `global.css` using the appropriate relative path.
> * Option 2: In `@repo/ui`, for example in `main.css`, list them; then import this main.css into `@repo/project`'s `global.css`.
>
> [...]
>
> They can rely on a shared configuration; you just need to import it, and Tailwind will detect all your own `@theme` and `@utility` syntax. For this, however, you will definitely need a `main.css` in `@repo/ui`. But don't forget the `@source`s either
>
> [...]
>
> The key point is that when assembling the UI package, the package itself should never provide the generated CSS, because that would lose Tailwind's advantage of being able to tree-shake utilities based on what's actually used in the final project.
>
> <hr>
> 
> Source: [Question: TailwindCSS with monorepo (official TailwindCSS Discord server)](https://discord.com/channels/486935104384532500/1428670670702907402/1428681108933050410)
