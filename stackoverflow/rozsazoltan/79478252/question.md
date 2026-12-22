# Stack Overflow Question 79478252

- Question ID: 79478252
- Title: How to disable dark mode in TailwindCSS 4
- URL: https://stackoverflow.com/questions/79478252/how-to-disable-dark-mode-in-tailwindcss-4
- Question author: Carmen
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

TailwindCSS recently released a major updated to version 4. One of the main changes is that it no longer uses a `tailwind.config.js` file, and instead all the configuration is managed through a single CSS file: [TailwindCSS upgrade guide][1]. Most of the time, the new configuration method is pretty straight forward. However, there's something I've been unable to do so far.

I usually want to completely disable dark mode. For this reason, I used to do this in the past in my configuration file:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    module.exports = {
      darkMode: false, // Disable dark mode
      theme: {
        extend: {},
      },
      plugins: [],
    }

<!-- end snippet -->

These would completely ignore any `dark:` classes when compiling. According to the [official documentation][2], dark mode now works using the CSS `prefers-color-scheme` media feature but there's no specific guidance in how to disable it.

I did find a sample to override the default functionality using this line in the new CSS configuration file: `@custom-variant dark (&:where(.dark, .dark *));`. Then, if I don't add the class `dark` up in the DOM tree, dark mode disabled but this feels like a clunky solution. When compiling the CSS file, all classes and styles for dark mode are still there, whereas my previous solution with the JavaScript configuration file omitted those.

What's the proper way to set up the new CSS configuration file to completely disable dark mode? I know that the logical solution would be to just remove any `dark:` classes, but I choose to work like this because I use some third part components and plugins that always force dark mode based on system preferences. Hence, my main website has no dark mode but the specific components do render in dark mode making it less visually pleasing. I appreciate any guidance.

Tailwind CSS' [official playground][3] could be used for testing. I've trying to use the following code for something simple:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <div class="bg-red-400 dark:bg-green-400 h-screen w-screen">
    </div>

<!-- end snippet -->

It's possible to review the generated CSS in the bottom left tab. Any code like this shouldn't be compiled with the appropriate configuration file:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .dark\:bg-green-400 {
      @media (prefers-color-scheme: dark) {
        background-color: var(--color-green-400);
      }
    }

<!-- end snippet -->

  [1]: https://tailwindcss.com/docs/upgrade-guide
  [2]: https://tailwindcss.com/docs/dark-mode
  [3]: https://play.tailwindcss.com/
