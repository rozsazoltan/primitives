# Stack Overflow Question 70754961 — Answers

- Question ID: 70754961
- Question title: Force tailwind to use compatible rgb() syntax?
- Question URL: https://stackoverflow.com/questions/70754961/force-tailwind-to-use-compatible-rgb-syntax
- Question author: henrikl
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79418094
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/70754961/force-tailwind-to-use-compatible-rgb-syntax/79418094#79418094
- Question author: henrikl

### Answer Markdown

### From Tailwind CSS v4 onwards

Starting from v4, TailwindCSS has switched from the old RGB color scale to using OKLCH. As a result, from v4 onwards, it is no longer possible to achieve a similar IE11-compatible configuration.

* [`tailwindlabs/tailwindcss` PR #14693: Add first draft of new wide-gamut color palette](https://github.com/tailwindlabs/tailwindcss/pull/14693)

OKLCH color values have been supported by all modern browsers since 2023. TailwindCSS will no longer lag behind due to IE11-compatible settings, as support for IE11 has been completely dropped.

* [`oklch()` browser compatibility](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch#browser_compatibility) - MDN Docs

> In general, Tailwind CSS v3.0 is designed for and tested on the latest stable versions of Chrome, Firefox, Edge, and Safari. It does not support any version of IE, including IE 11.

* [Browser Support](https://v3.tailwindcss.com/docs/browser-support) - TailwindCSS v3 Docs

> Tailwind CSS v4.0 is designed for and tested on modern browsers, and the core functionality of the framework specifically depends on these browser versions:
> 
> * Chrome 111 (released March 2023)
> * Safari 16.4 (released March 2023)
> * Firefox 128 (released July 2024)

* [Browser Support](https://tailwindcss.com/docs/compatibility#browser-support) - TailwindCSS v4 Docs
