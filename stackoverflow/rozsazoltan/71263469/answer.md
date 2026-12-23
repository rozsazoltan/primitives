# Stack Overflow Question 71263469 — Answers

- Question ID: 71263469
- Question title: TailwindCSS build is not working for Shopify theme
- Question URL: https://stackoverflow.com/questions/71263469/tailwindcss-build-is-not-working-for-shopify-theme
- Question author: Pratik Patel
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79868728
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71263469/tailwindcss-build-is-not-working-for-shopify-theme/79868728#79868728
- Question author: Pratik Patel

### Answer Markdown

### TailwindCSS v3

> warn - No utility classes were detected in your source files. If this is unexpected, double-check the `content` option in your Tailwind CSS configuration.

This error message indicates that either your **`tailwind.config.js` file does not exist, or it is not located in the project root** (where you run the `npx tailwindcss` command).

If the file does exist, then the error message clearly points to the missing `content` property, which is required to define in v3.

In the question, you declared a JSON file instead of a JS file, which could be the cause of the error.

### TailwindCSS v4

In the case of v4, you may encounter this message if you are mistakenly running TailwindCSS v3 under the assumption that you have installed v4. In this situation, it is recommended to verify the TailwindCSS version and reinstall it if necessary.

It can happen that running `npm install tailwindcss` installs v3 instead of the latest v4 if one of your other JavaScript dependencies explicitly requires v3. In that case, a version-specific override may be required.

In its first line, it will indicate if it is running in v3.
```none
npx tailwindcss
```

You can force the installation from the command line using the `--force` flag if another dependency still happens to require v3. Do not forget to follow the v4 installation steps from this point on; only replaced the `npm install tailwindcss` command with this one.
```none
npm install tailwindcss@4 --force
```

A slightly more sophisticated override is to use the overrides attribute in `package.json`. Also, keep in mind that v4 still requires the installation of additional packages.
```json
{
  "dependencies": {
    "tailwindcss": "^4.0.0"
  },
  "overrides": {
    "tailwindcss": "^4.0.0"
  }
}
```
