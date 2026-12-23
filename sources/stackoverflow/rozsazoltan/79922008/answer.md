# Stack Overflow Question 79922008 — Answers

- Question ID: 79922008
- Question title: How can I use Material UI 7 with Tailwind CSS 4?
- Question URL: https://stackoverflow.com/questions/79922008/how-can-i-use-material-ui-7-with-tailwind-css-4
- Question author: Karol
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79996759
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79922008/how-can-i-use-material-ui-7-with-tailwind-css-4/79996759#79996759
- Question author: Karol

### Answer Markdown

> But the button on page.tsx has rounded corners. Why?

As [Rico](https://stackoverflow.com/a/79996658/15167500) mentioned, MUI and Tailwind CSS conflict in several places and can override each other's styles.

As with many other framework integrations, you need to ensure:

* correct [layer order](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers#review_of_the_cascade_concept) ([`@layer`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer))
* correct class names, using prefixes where necessary; for example, [Tailwind CSS supports prefixing](https://tailwindcss.com/docs/upgrade-guide#using-a-prefix) its utilities
* correct handling of base styles, either enabling or disabling them as appropriate; for example, Tailwind CSS injects its [own base styles](https://github.com/tailwindlabs/tailwindcss/blob/v4.3.3/packages/tailwindcss/preflight.css) by default through [Preflight](https://tailwindcss.com/docs/preflight)

Here are some previous integration examples that cover these concepts and may help you build this setup yourself:
* [Can use both Tailwind CSS and Bootstrap at the same time?](https://stackoverflow.com/a/79561845/15167500)
* [TailwindCSS v4 utilities are too weak to override the styling of Ant Design v5 components](https://stackoverflow.com/a/79758663/15167500)
* [chakra-ui overwrites TailwindCSS utilities/classes](https://stackoverflow.com/a/79674300/15167500)
* [How to prevent TailwindCSS plugins from overriding third-party component styles](https://stackoverflow.com/a/79836789/15167500)
* [Radix UI's global CSS cannot be overridden with TailwindCSS utilities - only with !important](https://stackoverflow.com/a/79807110/15167500)

The following inline example shows the border radius you mentioned:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div id="root"></div>

    <script type="module">
    import React from "https://esm.sh/react@19";
    import { createRoot } from "https://esm.sh/react-dom@19/client";
    import Button from "https://esm.sh/@mui/material@7.3.9/Button";
    import GlobalStyles from "https://esm.sh/@mui/material@7.3.9/GlobalStyles";
    import { StyledEngineProvider } from "https://esm.sh/@mui/material@7.3.9/styles";

    function App() {
      return React.createElement(
        StyledEngineProvider,
        { enableCssLayer: true },

        React.createElement(
          "div",
          { className: "p-8 flex flex-col gap-4" },

          React.createElement(
            Button,
            {
              variant: "contained",
              className:
                "rounded-none bg-sky-500 px-8 py-4 text-white hover:bg-sky-700"
            },
            "MUI + Tailwind CSS"
          ),
          
          React.createElement(
            Button,
            {
              variant: "contained",
            },
            "Only MUI"
          ),
          
          React.createElement(
            "div",
            {
              variant: "contained",
              className:
                "rounded-none bg-sky-500 px-8 py-4 text-white hover:bg-sky-700"
            },
            "Only Tailwind CSS"
          ),
        )
      );
    }

    createRoot(document.getElementById("root")).render(
      React.createElement(App)
    );
    </script>

<!-- end snippet -->

Looking at the generated CSS, you can also see the `mui` layer appearing, as you described. Tailwind CSS mainly provides utility class styles, while the `mui` layer contains complete component styling with many rules. Because of that, we need to make the complete MUI component rules stronger than Tailwind CSS utilities. Let's see:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-css -->

    /* Added correctly layer ordering */
    @layer theme, base, mui, components, utilities;

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div id="root"></div>

    <script type="module">
    import React from "https://esm.sh/react@19";
    import { createRoot } from "https://esm.sh/react-dom@19/client";
    import Button from "https://esm.sh/@mui/material@7.3.9/Button";
    import GlobalStyles from "https://esm.sh/@mui/material@7.3.9/GlobalStyles";
    import { StyledEngineProvider } from "https://esm.sh/@mui/material@7.3.9/styles";

    function App() {
      return React.createElement(
        StyledEngineProvider,
        { enableCssLayer: true },

        React.createElement(
          "div",
          { className: "p-8 flex flex-col gap-4" },

          React.createElement(
            Button,
            {
              variant: "contained",
              className:
                "rounded-none bg-sky-500 px-8 py-4 text-white hover:bg-sky-700"
            },
            "MUI + Tailwind CSS"
          ),

          React.createElement(
            Button,
            {
              variant: "contained",
            },
            "Only MUI"
          ),

          React.createElement(
            "div",
            {
              variant: "contained",
              className:
                "rounded-none bg-sky-500 px-8 py-4 text-white hover:bg-sky-700"
            },
            "Only Tailwind CSS"
          ),
        )
      );
    }

    createRoot(document.getElementById("root")).render(
      React.createElement(App)
    );
    </script>

<!-- end snippet -->

Why did it work without issues? In Tailwind Play, default `@layer` order is overridden automatically, but that is not necessarily the case in a regular project.

### Use correctly layer ordering first

`@import "tailwindcss";` includes Tailwind CSS's default `@layer` order itself. If you need a different order, best approach is declare first your manually.

So in `globals.css`, use this instead:

```css
@layer theme, base, mui, components, utilities;
@import "tailwindcss";
```

Note: I added `enableCssLayer` by default since it was mentioned in the question.

* [Vite or any other SPA](https://mui.com/material-ui/customization/css-layers/#vite-or-any-other-spa-2) - not relevant, only for inline code snippet

```js
import { StyledEngineProvider } from "@mui/material/styles";

<StyledEngineProvider enableCssLayer>
  {children}
</StyledEngineProvider>
```

The standalone example above uses `StyledEngineProvider` because it runs as a plain client-side React application, not inside Next.js App Router.

### Important extra configuration for Next.js 16

* [Next.js Pages Router](https://mui.com/material-ui/customization/css-layers/#next-js-pages-router-2) for Next.js

In a real Next.js 16 App Router project, use `AppRouterCacheProvider` instead:

```tsx
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

<AppRouterCacheProvider options={{ enableCssLayer: true }}>
  {children}
</AppRouterCacheProvider>
```

Both approaches serve the same purpose here: they place MUI-generated styles into the `mui` cascade layer. Difference is integration environment: `StyledEngineProvider` for standalone React/SPAs, `AppRouterCacheProvider` for Next.js App Router.

For Next.js, consistently declare the same layer order again in `modularCssLayers`:

* [Usage with other styling solutions](https://mui.com/material-ui/customization/css-layers/#usage-with-other-styling-solutions) - e.g. for Tailwind CSS

**theme.ts**
```js
"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  modularCssLayers: "@layer theme, base, mui, components, utilities;",
  typography: {
    fontFamily: "var(--font-sans), sans-serif",
  },
});

export default theme;
```
