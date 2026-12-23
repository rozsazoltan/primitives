# Stack Overflow Question 79799492 — Answers

- Question ID: 79799492
- Question title: All components from the UI package are included in the project's generated CSS, but I don't use every component
- Question URL: https://stackoverflow.com/questions/79799492/all-components-from-the-ui-package-are-included-in-the-projects-generated-css
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79799493
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79799492/all-components-from-the-ui-package-are-included-in-the-projects-generated-css/79799493#79799493
- Question author: rozsazoltan

### Answer Markdown

Since you're declaring the entire folder as a source for the package, it's logical that TailwindCSS will include all the contents of the folder - every component - in the generated CSS, regardless of whether they are actually used.

### Declare independent `@source`s manually for every component

To reduce the generated CSS size to include only the components that are actually used, you need to add the paths of the used files individually with the `@source` directive. In your case:

**./src/main.css** (project)
```css
/* Step 1 - Install TailwindCSS */
@import "tailwindcss";

/* Step 2 - Declare source for my package (relative path) */
@source "./../node_modules/package-name/components/Button.tsx";

/* If you use multiple components, each one needs to be added individually */
@source "./../node_modules/package-name/components/Input.tsx";
@source "./../node_modules/package-name/components/Select.tsx";
/* ... */
```

**Note**: _So TailwindCSS only processes the components that you've added with `@source`, not the entire folder._

### Ship independent `@source`s by package for every component

This is quite a clumsy solution for a package, but TailwindCSS is capable of interpreting `@source` directives declared in the CSS provided by the package. Therefore, it's worth shipping an appropriate CSS import alongside each component - in this case, the relative path only needs to be relative to that specific CSS file.

So, in the package, I would generate something like this:

**./components/Button.tsx** (it includes the declaration of your component; I won't go into details)<br>
**./components/button.css** (package)
```css
@source "./Button.tsx";
```

**./components/Input.tsx** (it includes the declaration of your component; I won't go into details)<br>
**./components/input.css** (package)
```css
@source "./Input.tsx";
```

The package needs to provide the exports properly in its `package.json`:
```json
{
  "name": "package-name",
  "version": "1.0.0",
  "exports": {
    "./button": {
      "import": "./components/button.css"
    },
    "./input": {
      "import": "./components/input.css"
    }
  },
}
```

And in the final project where the package is used, you can now reference individual components much more cleanly, even manually if needed:

**./src/main.css** (project)
```css
/* Step 1 - Install TailwindCSS */
@import "tailwindcss";

/* Step 2 - Declare source for my package */
@import "package-name/button";

/* If you use multiple components, each one needs to be added individually */
@import "package-name/input";
@import "package-name/select";
/* ... */
```

**Note**: _It's the same solution as before, just much cleaner and without the need for long relative paths in the projects. It will be far more consistent and maintainable later on, and this requires some extra work inside the package._
