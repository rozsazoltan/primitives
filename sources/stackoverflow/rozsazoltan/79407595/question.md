# Stack Overflow Question 79407595

- Question ID: 79407595
- Title: Can't install TailwindCSS 4 standalone
- URL: https://stackoverflow.com/questions/79407595/cant-install-tailwindcss-4-standalone
- Question author: Michael
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Trying to install Tailwind 4.0 full standalone CLI following their own documentation here:
* [Standalone CLI: Use Tailwind CSS without Node.js](https://tailwindcss.com/blog/standalone-cli) - TailwindCSS Blog

I copy and paste the example for macOS arm64 as those apply to my hardware:   
* [Download `tailwindcss-macos-arm64` from v4.0.3 release](https://github.com/tailwindlabs/tailwindcss/releases/v4.0.3) - TailwindCSS Release - GitHub

```
chmod +x tailwindcss-macos-arm64
mv tailwindcss-macos-arm64 tailwindcss
```

So far so good. To get the config file I'm instructed to: `./tailwindcss init` but I get:

> Invalid command: init

What am I missing/doing wrong?
