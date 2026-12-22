# Stack Overflow Question 79799492

- Question ID: 79799492
- Title: All components from the UI package are included in the project's generated CSS, but I don't use every component
- URL: https://stackoverflow.com/questions/79799492/all-components-from-the-ui-package-are-included-in-the-projects-generated-css
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm creating a "component" package that uses Tailwind utilities. For example, inside the package, I declare components like Button (`./components/Button.tsx`) and Input (`./components/Input.tsx`).

Currently, I recommend that when installing the package - following the approach suggested in a previous answer -:
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

developers add my package's components directory to their TailwindCSS `@source` directive:

**./src/main.css**
```css
/* Step 1 - Install TailwindCSS */
@import "tailwindcss";

/* Step 2 - Declare source for my package (relative path) */
@source "./../node_modules/package-name/components";
```

However, the result of this is that even if the final project only uses the _Button_ component, _all the classes used in `Input.tsx` also end up_ in the generated CSS.

(This is just an example with two components, but if scaled up to, say, 100 components,
many unused classes would unnecessarily bloat the final production CSS size.)

How can I reduce the generated CSS size so that it only includes the classes actually used by the components in the project?
