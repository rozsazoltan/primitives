# Stack Overflow Question 79814548

- Question ID: 79814548
- Title: Using TailwindCSS v4 in Bun SSR - how can I integrate it?
- URL: https://stackoverflow.com/questions/79814548/using-tailwindcss-v4-in-bun-ssr-how-can-i-integrate-it
- Question author: Gabriel Rubio
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

The TailwindCSS website currently doesn't have any guidance related to Bun, so it's difficult for me to figure out how to properly integrate v4 with Bun SSR. I found a `bun-plugin-tailwind` dependency on npmjs.com, which references to the official TailwindCSS website and repository, so I started using it (`"bun-plugin-tailwind": "^0.1.2"`).

So I'm trying to configure my project with SSR and TailwindCSS v4. On the SSR side, I don't see the effect of TailwindCSS utilities - in the DevTools, the styles for the CSS classes don't appear, as if TailwindCSS v4 isn't working correctly.

On client routes, it works fine, but I want it to work properly on SSR routes as well.
  
**package json**
```json
{
  "name": "bun-react-template",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "bun --hot src/index.ts",
    "start": "NODE_ENV=production bun src/index.ts",
    "build": "bun run build.ts"
  },
  "dependencies": {
    "bun-plugin-tailwind": "^0.1.2",
    "react": "^19",
    "react-dom": "^19",
    "tailwindcss": "^4.1.11"
  },
  "devDependencies": {
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@types/bun": "latest"
  }
}
```

**bunfig.toml**
```toml
[serve.static]
plugins = ["bun-plugin-tailwind"]
env = "BUN_PUBLIC_*"
```

**bun.serve**
```ts
import { serve } from "bun";
import { dashboardHTML } from "./dashboard";
import { apiRoutes } from "./api";
import { webpageRoutes } from "./webpage";

const server = serve({
  routes: {
    // Dashboard at /dashboard
    "/dashboard": dashboardHTML, // TailwindCSS utilities working correctly in client routes

    // API routes
    ...apiRoutes,

    // Webpage routes SSR
    ...webpageRoutes, // TailwindCSS utilities doesn't working in SSR routes
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
```

**SSR Routes**
```tsx
export const webpageRoutes = {
  "/": async function fetch() {
    const stream = await renderToReadableStream(
      <Layout>
        <Home />
      </Layout>
    );
    return new Response(stream, {
      headers: { "Content-Type": "text/html" },
    });
  },
};
```

**Layout wrapper for SSR Routes**
```tsx
import React from "react";
import Header from "./header";
import Footer from "./footer";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <html lang="es">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Title</title>
        <meta
          name="description"
          content="description"
        />
        <meta
          name="keywords"
          content=""
        />
        <meta name="author" content="" />
        <link rel="stylesheet" href="/global.css" />
        {/* <link rel="icon" href="/favicon.ico" /> */}
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
};

export default Layout;
```

**Home to test TailwindCSS utilities**
```
const Home = () => {
  return <div className="size-96">Home</div>;
};

export default Home;
```
