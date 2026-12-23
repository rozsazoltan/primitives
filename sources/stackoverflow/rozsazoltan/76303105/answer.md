# Stack Overflow Question 76303105 — Answers

- Question ID: 76303105
- Question title: How can I use TailwindCSS without internet?
- Question URL: https://stackoverflow.com/questions/76303105/how-can-i-use-tailwindcss-without-internet
- Question author: GlitchyTurtle32
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79691789
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76303105/how-can-i-use-tailwindcss-without-internet/79691789#79691789
- Question author: GlitchyTurtle32

### Answer Markdown

## Solution #1: Standalone

### Can use Standalone instead of NPM packages

Just download the standalone version from the internet and move it offline to wherever you want.

* https://github.com/tailwindlabs/tailwindcss/releases/latest

Download the latest (or any other) version. Then place it wherever you want to store it. After that, simply run the executable file from the CMD, and you can control its execution using CLI-like flags.

#### Download Standalone

##### macOS

```none
# macOS ARM64 (Apple Silicon - M1, M2, M3, etc.)
curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-macos-arm64
chmod +x tailwindcss-macos-arm64
mv tailwindcss-macos-arm64 tailwindcss

# or macOS x64 (Intel)
curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-macos-x64
chmod +x tailwindcss-macos-x64
mv tailwindcss-macos-x64 tailwindcss
```

##### Windows

```none
# Windows x64
curl -LO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-windows-x64.exe
move tailwindcss-windows-x64.exe tailwindcss.exe
```

##### Linux

```none
# Linux x64 (standard glibc)
curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-linux-x64
chmod +x tailwindcss-linux-x64
mv tailwindcss-linux-x64 tailwindcss

# or Linux x64 musl (pl. Alpine Linux)
curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-linux-x64-musl
chmod +x tailwindcss-linux-x64-musl
mv tailwindcss-linux-x64-musl tailwindcss

# or Linux ARM64 (pl. Raspberry Pi)
curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-linux-arm64
chmod +x tailwindcss-linux-arm64
mv tailwindcss-linux-arm64 tailwindcss

# or Linux ARM64 musl
curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-linux-arm64-musl
chmod +x tailwindcss-linux-arm64-musl
mv tailwindcss-linux-arm64-musl tailwindcss
```

#### Install TailwindCSS v4 with Standalone

You should follow the Tailwind CLI instructions, except for the NPM installation step. Instead of running NPM at the end, you need to run the downloaded executable file.

* https://tailwindcss.com/docs/installation/tailwind-cli

**src/input.css**
```css
@import "tailwindcss";
```

**src/index.html**
```html
<!doctype html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="./output.css" rel="stylesheet">
</head>
<body>
  <h1 class="text-3xl font-bold underline">
    Hello world!
  </h1>
</body>
</html>
```

Now can start watch server:
```none
# macOS or Linux
./tailwindcss -i ./src/input.css -o ./src/output.css --watch

# Windows
./tailwindcss.exe -i ./src/input.css -o ./src/output.css --watch
```

Or can build production:
```none
# macOS or Linux
./tailwindcss -i ./src/input.css -o ./src/output.css --minify

# Windows
./tailwindcss.exe -i ./src/input.css -o ./src/output.css --minify
```

## Solution #2: NPM packages

### Internet is only required for installing NPM packages

Although, if you have the opportunity to run `npm install` with an internet connection, it will work offline afterward. Internet has never been required to use an already installed package.

The Vite, PostCSS, and CLI packages all work. Internet access is only required for installing or updating the packages, but after installation, the packages on the machine can be run offline.

Hot-reload can make development easier with the CLI; it also requires an internet connection for installation, but afterwards it works offline.

* [When changes are made to files, the webpage does not refresh automatically](https://stackoverflow.com/a/79638792/15167500)
