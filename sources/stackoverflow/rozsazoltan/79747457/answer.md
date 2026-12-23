# Stack Overflow Question 79747457 — Answers

- Question ID: 79747457
- Question title: Nativewind classes being removed with Storybook
- Question URL: https://stackoverflow.com/questions/79747457/nativewind-classes-being-removed-with-storybook
- Question author: Ethan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79747555
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79747457/nativewind-classes-being-removed-with-storybook/79747555#79747555
- Question author: Ethan

### Answer Markdown

I think the error is related to the installation. You're trying to install Nativewind v4, which is based on TailwindCSS v3, but the latest version uses TailwindCSS v4, which requires at least Nativewind v5. (TailwindCSS v4 no longer uses `tailwind.config.js`, which is why you're noticing the anomaly.)

Nativewind v5, although available, is not yet stable, so I'm showing the migration steps at your own risk:
* [How to migrate from Nativewind v4 to v5](https://www.nativewind.dev/blog/v5-migration-guide) - Nativewind Docs

The recommendation for a production project is to install TailwindCSS v3 and Nativewind v4. You can achieve this for TailwindCSS with a version-specific installation:
* [Cannot build frontend using TailwindCSS](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [How to install TailwindCSS v3 with PostCSS](https://v3.tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v3 Docs
* [How to install Nativewind with TailwindCSS v3](https://www.nativewind.dev/docs/getting-started/installation) - Nativewind Docs

```none
npm uninstall @tailwindcss/vite @tailwindcss/postcss

npm install nativewind react-native-reanimated@~3.17.4 react-native-safe-area-context@5.4.0
npm install --dev tailwindcss@^3.4.17 prettier-plugin-tailwindcss@^0.5.11
```
