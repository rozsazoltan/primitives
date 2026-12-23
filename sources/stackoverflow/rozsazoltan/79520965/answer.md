# Stack Overflow Question 79520965 — Answers

- Question ID: 79520965
- Question title: TailwindCSS PostCSS Build Error: Cannot read properties of undefined (reading 'blocklist')
- Question URL: https://stackoverflow.com/questions/79520965/tailwindcss-postcss-build-error-cannot-read-properties-of-undefined-reading-b
- Question author: user25669822
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79520989
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79520965/tailwindcss-postcss-build-error-cannot-read-properties-of-undefined-reading-b/79520989#79520989
- Question author: user25669822

### Answer Markdown

### TailwindCSS v4

`blocklist` avaliable from **v4.0.0** or higher.

The `blocklist` setting added to the legacy JavaScript-based configuration in PR #14556, but it did not receive retroactive support in v3.

* [Changelog: What's change in release v4.0.0-alpha.26](https://github.com/tailwindlabs/tailwindcss/compare/v4.0.0-alpha.25...v4.0.0-alpha.26)
* [`tailwindlabs/tailwindcss` PR #14556: Add blocklist support from v3 config files](https://github.com/tailwindlabs/tailwindcss/pull/14556)

### TailwindCSS v3

`blocklist` avaliable from v3.2.4 or higher and fixed from **v3.2.5** or higher.

The blocklist itself was introduced in v3 in PR #9812. It was released in v3.2.4 on November 11, 2022. So you need at least version v3.2.4.

* [Changelog: What's change in release v3.2.4](https://github.com/tailwindlabs/tailwindcss/compare/v3.2.3...v3.2.4)
* [`tailwindlabs/tailwindcss` PR #9812: Allow users to block generation of certain utilities](https://github.com/tailwindlabs/tailwindcss/pull/9812)

However, its type was omitted from the TypeScript Config type, which was later added in PR #10239 in the v3.2.5 release.

* [Changelog: What's change in release v3.2.5](https://github.com/tailwindlabs/tailwindcss/compare/v3.2.4...v3.2.5)
* [`tailwindlabs/tailwindcss` PR #10239: Fix missing blocklist type](https://github.com/tailwindlabs/tailwindcss/pull/10239)

### Conclusion

I believe your installed Tailwind CSS version might be 3.2.4 (or lower), where the blocklist type was still incorrect.

Although [you mentioned in a comment that you think you're using v4.0.14](https://stackoverflow.com/questions/79520965/tailwindcss-postcss-build-error-cannot-read-properties-of-undefined-reading-b#comment140239455_79520966), that's impossible. From your configuration file, it's clear that the installed version is v3.

> ```js
> const tailwindcss = require('tailwindcss');
> ```

The [quoted code snippet](https://stackoverflow.com/q/79520965/15167500) is a typical v3 installation. Starting from v4, a separate PostCSS package was released under the name `@tailwindcss/postcss`. From v4 onwards, you should install Tailwind CSS into the mix using this package, so it's likely that you're mistaken in thinking you're using v4.

To install the latest v3 version of Tailwind CSS, but at least v3.2.5, use the following command:
```none
npm install tailwindcss@^3.2.5
```

If the command fails, npm will likely provide information about which dependency is preventing the installation of this version of TailwindCSS. It's likely that some dependency is restricting you to a lower version instead of the latest v3.

Installing the stable v4 would require a full migration, for which you can follow the migration guide. But again, that solving the problem does not require a v4 migration, as installing v3.2.5 is sufficient to resolve the issue.

* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v3 to v4 Docs
* [What changed from v4 onwards?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
