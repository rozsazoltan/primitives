# Stack Overflow Question 79557932 — Answers

- Question ID: 79557932
- Question title: Tailwind CSS V4.1 having issue with VS code auto-complete suggestion for my Vite React project
- Question URL: https://stackoverflow.com/questions/79557932/tailwind-css-v4-1-having-issue-with-vs-code-auto-complete-suggestion-for-my-vite
- Question author: saugat karki
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79558016
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79557932/tailwind-css-v4-1-having-issue-with-vs-code-auto-complete-suggestion-for-my-vite/79558016#79558016
- Question author: saugat karki

### Answer Markdown

I see you're using the official TailwindCSS IntelliSense extension. By default, the extension only provides hints inside `class="..."` and `className="..."` attributes. However, this can be extended with additional attributes, functions, or even custom regex syntax.

* [Tailwind CSS autocomplete in VSCode for twrnc package](https://stackoverflow.com/a/79525636/15167500) - StackOverflow

**Note**: _The example below is specifically tailored for the twrnc package, but of course, you can customize it for any of your own functions or attributes._

> ### From TailwindCSS IntelliSense v0.14.10
> For the TailwindCSS IntelliSense to work within the `tw` function added by [twrnc](https://www.npmjs.com/package/twrnc), you need to add the function name to [`tailwindCSS.classFunctions`](https://github.com/tailwindlabs/tailwindcss-intellisense?tab=readme-ov-file#tailwindcssclassfunctions), like this:
> ```json
> {
>   "tailwindCSS.classFunctions": ["tw", "tw.style"]
> }
> ```
> * [PR #1258: Add `tailwindCSS.classFunctions` setting](https://github.com/tailwindlabs/tailwindcss-intellisense/pull/1258)
> * [Avaliable from v0.14.10 (2025-03-20)](https://github.com/tailwindlabs/tailwindcss-intellisense/releases/tag/v0.14.10)
> 
> **Note**: _This only replaces `classRegex`; however, using `classAttributes` alongside it is still recommended._

This enables autocomplete in the `tw("...")` and `tw.style("...")` functions without using regex.

> ### Until TailwindCSS IntelliSense v0.14.9
> However, if you want it to work in the style attribute within an HTML structure, you need to add the following alongside the default class and className:
> ```json
> {
>   "tailwindCSS.classAttributes": [
>     // ...
>     "style"
>   ],
> }
> ```
> 
> Additionally, you can use the classRegex expression you mentioned to declare the hint to be requested when calling the function, based on [twrnc's recommendation](https://github.com/jaredh159/tailwind-react-native-classnames?tab=readme-ov-file#vs-code-intellisense):
> ```json
> {
>   "tailwindCSS.experimental.classRegex": [
>     "tw`([^`]*)",
>     ["tw.style\\(([^)]*)\\)", "'([^']*)'"]
>   ]
> }
> ```
> * [twrnc's settings for TailwindCSS IntelliSense v0.14.9](https://github.com/jaredh159/tailwind-react-native-classnames?tab=readme-ov-file#vs-code-intellisense)

The first enables autocomplete inside the `style="..."` attribute, and the second one is an older expression for enabling it within `tw("...")` and `tw.style("...")` functions as well.
