# Stack Overflow Question 79653208

- Question ID: 79653208
- Title: How do I exclude parts of html when building with Vite
- URL: https://stackoverflow.com/questions/79653208/how-do-i-exclude-parts-of-html-when-building-with-vite
- Question author: Aaron Balthaser
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am attempting to remove parts of an html file during build. It might be easier to look at my code to understand. You will notice that in my html I have added exclude start and end comments. I want to remove this and any other fragments that have this during build.

HTML index.html

    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <!-- EXCLUDE_START -->
        <link
          rel="stylesheet"
          href=""
          media="all"
        />
        <!-- EXCLUDE_END -->
    
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Vite + TS</title>
      </head>
      <body>
    
      </body>
    </html>

This is what I have attempted. I installed a plugin and tried passing it into plugins object and using the replace function. There are no errors and no results as well.

Config vite.config

    import { defineConfig } from "vite";
    import { glob } from "glob";
    
    import replace from "rollup-plugin-re";
    
    export default defineConfig({
      input: "./index.html",
      plugins: [
        replace({
          patterns: [
            {
              match: /<!--\s*EXCLUDE_START\s*-->[\s\S]*?<!--\s*EXCLUDE_END\s*-->/g,
              test: "./index.html", // Apply this rule to index.html
              replace: "", // Replace the matched content with an empty string
            },
          ],
        }),
      ],
      css: {
        preprocessorOptions: {
          scss: {
            api: "modern-compiler",
            loadPaths: glob.sync("./node_modules/{@tras}/*/src/scss"),
          },
        },
      },
      server: {
        proxy: {
          "/wss": {
            target: "",
            changeOrigin: true,
          },
        },
      },
    });

Then I tried passing the same options into the rollup options

    export default defineConfig({
      input: "./index.html",
      css: {
        preprocessorOptions: {
          scss: {
            api: "modern-compiler",
            loadPaths: glob.sync("./node_modules/{@ts}/*/src/scss"),
          },
        },
      },
      server: {
        proxy: {
          "/wss": {
            target: "",
            changeOrigin: true,
          },
        },
      },
      build: {
        rollupOptions: {
          input: "index.html",
          plugins: [
            replace({
              patterns: [
                {
                  match:
                    /<!--\s*EXCLUDE_START\s*-->[\s\S]*?<!--\s*EXCLUDE_END\s*-->/g,
                  test: "index.html", // Apply this rule to index.html
                  replace: "", // Replace the matched content with an empty string
                },
              ],
            }),
          ],
        },
      },
    });

This also does not work. Any assistance would be appreciated.
