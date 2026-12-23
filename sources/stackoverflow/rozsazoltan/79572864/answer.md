# Stack Overflow Question 79572864 — Answers

- Question ID: 79572864
- Question title: How to config Hero UI with TailwindCSS v4
- Question URL: https://stackoverflow.com/questions/79572864/how-to-config-hero-ui-with-tailwindcss-v4
- Question author: Gazi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79573324
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79572864/how-to-config-hero-ui-with-tailwindcss-v4/79573324#79573324
- Question author: Gazi

### Answer Markdown

**TL;DR**: The question originally came up before official support was available. As of v2.8, HeroUI supports Tailwind CSS v4, and the documentation now correctly reflects how it works.

## Update (2025-07-15)

After the merge of HeroUI PR [#4656](https://github.com/heroui-inc/heroui/releases/tag/@heroui/react@2.8.0), support for TailwindCSS v4 became available with the release of the [v2.8.0 stable/latest (non-beta) version on 2025-07-15](https://github.com/heroui-inc/heroui/releases/tag/@heroui/react@2.8.0).

## Original (2025-04-14)

### HeroUI actively working on TailwindCSS v4 support

You mentioned that you're using HeroUI v2.7.6:
> ```json
> {
>   "dependencies": {
>     "@heroui/react": "^2.7.6",
>   }
> }
> ```

However, support for TailwindCSS v4 is still actively in development and currently only available in the beta version:
> We're actively working on Tailwind CSS v4 support! You can check out our beta version at [beta.heroui.com](https://beta.heroui.com/).

* [Release Note: HeroUI v2.7.0 - What's next?](https://www.heroui.com/blog/v2.7.0#whats-next) - HeroUI Docs

So, for TailwindCSS v4 support, you'll need at least v2.8; that is, the current HeroUI beta.

* [HeroUI Beta Docs](https://beta.heroui.com)
* [TailwindCSS v4 Support](https://beta.heroui.com/docs/guide/tailwind-v4) - HeroUI Beta Docs

```none
npm install @heroui/react@beta
```

**Note**: _Although the migration step mentions using the JS-based legacy configuration for TailwindCSS v4, I believe it's not mandatory._

**TIP**: _For a production project, I recommend waiting for the next stable release. TailwindCSS v3 can be migrated to v4 later as well._

### Automatic Source Detection

Starting with TailwindCSS v4, automatic source detection is integrated. It knows which files to scan and where to look. However, it ignores paths listed in `.gitignore`, including `node_modules`. That's why it's necessary to specify the path to certain packages that need to be scanned; but simply providing the path is sufficient:

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [TailwindCSS v4 does not apply styles in packages/components](https://stackoverflow.com/a/79542066/15167500) - StackOverflow

**./src/global.css**
```css
@import 'tailwindcss';

@source '../node_modules/@heroui/theme/dist';

@custom-variant dark (&:is(.dark *));
```

**Note**: _Remember that the `@source` directive expects a relative path starting from the folder of the current CSS file. So, based on the path you mentioned in your question, your `global.css` is presumably one level deeper than `node_modules`, for example, located in the `src` folder. (In the case of `./src/css/global.css`, the path would already be something like `./../../node_modules...`)._
