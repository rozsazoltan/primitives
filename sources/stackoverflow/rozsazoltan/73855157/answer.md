# Stack Overflow Question 73855157 — Answers

- Question ID: 73855157
- Question title: How to use TailwindCSS without Node.js and npm?
- Question URL: https://stackoverflow.com/questions/73855157/how-to-use-tailwindcss-without-node-js-and-npm
- Question author: Skull Crasher
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 3

- Answer ID: 79805241
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/73855157/how-to-use-tailwindcss-without-node-js-and-npm/79805241#79805241
- Question author: Skull Crasher

### Answer Markdown

**Note**: _This answer is only useful for playgrounds or quick demos. If you are developing a production project, do not use the TailwindCSS CDN version, as it regenerates the output on the client every time the page reloads, slows down page loading, prevents effective caching, and causes many other issues._

* [Why stop using Play CDN for production](https://stackoverflow.com/a/79772442/15167500)

## Play CDN for playgrounds (don't use for production)

### TailwindCSS v4 (_CSS-first configuration access_)

Starting from v4, `cdn.tailwindcss.com` running under its own domain is discontinued; instead, the TailwindCSS CDN version is distributed via the well-known `cdn.jsdelivr.net`.

* https://tailwindcss.com/docs/installation/play-cdn

However, from v4 onwards, the package named `tailwindcss` has been split into multiple parts, such as `@tailwindcss/cli`, `@tailwindcss/postcss`, or `@tailwindcss/vite`. The CDN version also comes as a separate package called `@tailwindcss/browser`.

After importing, TailwindCSS syntax can be used directly in the appropriate `<style>` tag. There is no need for an `@import "tailwindcss";` declaration - if it is missing, the CDN automatically handles it.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-midnight: #121063;
      --color-tahiti: #3ab7bf;
    }
    </style>

    <div class="w-48 h-12 bg-midnight text-tahiti text-2xl">
      Hello World
    </div>

<!-- end snippet -->

Special versioning is done using the `@` symbol:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.0.0"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-midnight: #121063;
      --color-tahiti: #3ab7bf;
    }
    </style>

    <div class="w-48 h-12 bg-midnight text-tahiti text-2xl">
      Hello World
    </div>

<!-- end snippet -->

Preflight can of course be disabled:

* https://tailwindcss.com/docs/preflight#disabling-preflight

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @layer theme, base, components, utilities;

    @import "tailwindcss/theme.css" layer(theme);
    @import "tailwindcss/utilities.css" layer(utilities);

    @theme {
      --color-midnight: #121063;
      --color-tahiti: #3ab7bf;
    }
    </style>

    <div class="w-48 h-12 bg-midnight text-tahiti text-2xl">
      Hello World
    </div>

<!-- end snippet -->

### TailwindCSS v3 (_JS-based configuration access_)

Some answers have already mentioned that for TailwindCSS v3 versions, `cdn.tailwindcss.com` can be used. By including it, you can use the latest v3 version.

* https://v3.tailwindcss.com/docs/installation/play-cdn

This also allows us to temporarily simulate a `tailwind.config.js` using a `tailwind.config` JavaScript object. Providing `content` property is not possible in a meaningful way.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            midnight: '#121063',
            tahiti: '#3ab7bf',
          },
        },
      },
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="w-48 h-12 bg-midnight text-tahiti text-2xl">
      Hello World
    </div>


<!-- end snippet -->

Special versioning is done using the `/` symbol:

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            midnight: '#121063',
            tahiti: '#3ab7bf',
          },
        },
      },
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com/3.0.0"></script>

    <div class="w-48 h-12 bg-midnight text-tahiti text-2xl">
      Hello World
    </div>

<!-- end snippet -->

### TailwindCSS v2 (_Precompiled CSS without configuration_)

v2 was primarily shipped through the `unpkg.com` CDN and had a much more limited scope - it only provided a precompiled, non-configurable stylesheet:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <link href="https://unpkg.com/tailwindcss@^2/dist/tailwind.min.css" rel="stylesheet">

    <div class="w-48 h-12 bg-blue-600 text-green-200 text-2xl">
      Hello World
    </div>

<!-- end snippet -->

Special versioning is done using the `@` symbol:

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <link href="https://unpkg.com/tailwindcss@^2.0.0/dist/tailwind.min.css" rel="stylesheet">

    <div class="w-48 h-12 bg-blue-600 text-green-200 text-2xl">
      Hello World
    </div>

<!-- end snippet -->

### TailwindCSS v1 (_Precompiled CSS without configuration_)

v1 was primarily shipped through the `unpkg.com` CDN and had a much more limited scope - it only provided a precompiled, non-configurable stylesheet:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <link href="https://unpkg.com/tailwindcss@^1/dist/tailwind.min.css" rel="stylesheet">

    <div class="w-48 h-12 bg-blue-600 text-green-200 text-2xl">
      Hello World
    </div>

<!-- end snippet -->

Special versioning is done using the `@` symbol:

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <link href="https://unpkg.com/tailwindcss@^1.0.0/dist/tailwind.min.css" rel="stylesheet">

    <div class="w-48 h-12 bg-blue-600 text-green-200 text-2xl">
      Hello World
    </div>

<!-- end snippet -->

## Answer 2 of 3

- Answer ID: 79805223
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/73855157/how-to-use-tailwindcss-without-node-js-and-npm/79805223#79805223
- Question author: Skull Crasher

### Answer Markdown

Just use official **TailwindCSS v4 Standalone executables** for Windows, macOS or Linux.

Source: [Guide for **TailwindCSS v4 Standalone** (executables)](https://rozsazoltan.vercel.app/docs/tailwindcss/installation/plugin-guides/cli/standalone)

## Download

Manually, you can download the appropriate executable using the following links:
* [Windows x64](https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-windows-x64.exe)
* [macOS ARM (M1/M2/M3)](https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-macos-arm64)
* [macOS Intel](https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-macos-x64)
* [Linux ARM64](https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-linux-arm64)
* [Linux x64](https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-linux-x64)

Or, automatically, you can use the same links to generate the executable directly in CMD and rename it to tailwindcss, on any system:

### Windows

Option 1: PowerShell
```none
# Download Tailwind CSS standalone
Invoke-WebRequest -Uri "https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-windows-x64.exe" -OutFile "tailwindcss.exe"
# Make it executable (if needed)
# No additional permissions needed on Windows
```

Option 2: Command Prompt
```none
REM Download Tailwind CSS standalone using curl (Windows 10 1803+)
curl -L -o tailwindcss.exe https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-windows-x64.exe
```

### macOS

For ARM (M1/M2/M3)
```none
# Download for macOS ARM (M1/M2/M3)
curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-macos-arm64
chmod +x tailwindcss-macos-arm64
mv tailwindcss-macos-arm64 tailwindcss
```

For Intel
```none
# Download for macOS Intel
curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-macos-x64
chmod +x tailwindcss-macos-x64
mv tailwindcss-macos-x64 tailwindcss
```

### Linux

For x64
```none
# Download for Linux x64
curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-linux-x64
chmod +x tailwindcss-linux-x64
mv tailwindcss-linux-x64 tailwindcss
```

For ARM64
```none
# Download for Linux ARM64
curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-linux-arm64
chmod +x tailwindcss-linux-arm64
mv tailwindcss-linux-arm64 tailwindcss
```

## Usage

**Note**: _The usage example is based on the automation setup, so I'm assuming your downloaded file is named either `tailwindcss` or `tailwindcss.exe`._

At this point, you can't use it globally yet, but you can already run it with `/path/to/tailwindcss`. Let's assume you downloaded it into the same folder as your project - in that case, you can access it directly using `./tailwindcss` (or `./tailwindcss.exe`).

(I'll cover how to make it globally accessible at the end of the answer.)

### Import Tailwind in your CSS

Traditionally, for every TailwindCSS v4 project, place the required CSS imports in your project's main CSS file.

**./src/input.css**
```css
@import "tailwindcss";
```

### Start the Tailwind CLI build process

Now, just like when running the Tailwind CLI installed via npm, you can use the downloaded executable file with similar flags. Run the executable CLI tool to scan your source files for classes and build your CSS.

```none
./tailwindcss.exe -i ./src/input.css -o ./output.css --watch
```

**Tip**: _With the `--watch` flag, the command runs continuously until stopped and regenerates output.css on every file change. Without the flag, the command runs only once._

### Start using Tailwind in your HTML

You need to reference the generated `output.css` properly in your main HTML file.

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

## How to use executable globally

### Windows

To use the downloaded executable globally on Windows, it's best to place it in a folder separate from your project - for example, `C:\bin` or something similar, where you can keep all such executables.

After that, add the chosen folder to your PATH environment variable; and `tailwindcss.exe` can be run from anywhere.

### macOS and Linux

On macOS and Linux, simply copy the file to `/usr/local/bin`. Or, if you don't have permission, you can use an alternative folder, e.g.: `~/bin`.

After that, the `tailwindcss` can be run from anywhere.

## Answer 3 of 3

- Answer ID: 79891577
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/73855157/how-to-use-tailwindcss-without-node-js-and-npm/79891577#79891577
- Question author: Skull Crasher

### Answer Markdown

As I explained in [another answer](https://stackoverflow.com/a/79805223/15167500), TailwindCSS Standalone is a viable solution for using it without Node.js or npm. However, in that post, I demonstrated the manual installation of standalone executables. It is often much faster to use a proven version manager instead, such as ubi or mise-en-place.

I primarily use mise-en-place, so I can easily provide a demonstration for that, but the process is quite similar when using ubi.

First, install the version manager:
* https://mise.jdx.dev/getting-started.html

Next, install it as a TailwindCSS alias to avoid constantly using the long backend reference.

```none
mise plugin rm tailwindcss
mise config set tool_alias.tailwindcss github:tailwindlabs/tailwindcss
```

Now, you can browse official `tailwindlabs/tailwindcss` releases (without 3rd manipulation) under the name `tailwindcss` and install major, minor, or patch versions either globally or project-specifically.

```none
# Install and set globally selected TailwindCSS version
mise use -g tailwindcss@4

# Install and set locally selected TailwindCSS version (for current directory)
mise use tailwindcss@4

# Reference to the absolute latest version
mise use tailwindcss@latest

# Reference to the latest stable v4
mise use tailwindcss@4

# Reference to the latest stable v3 (for compatibility)
mise use tailwindcss@3

# Reference to a specific patch version
mise use tailwindcss@3.4.15

# Check installed TailwindCSS versions
mise ls tailwindcss
```

Regardless of the version, the command remains the same:

```none
# For development (runs until you stop it)
tailwindcss -i input.css -o output.css --watch

# For production (runs once)
tailwindcss -i input.css -o output.css
```

One of the most powerful features of `mise` is how it handles version resolutions. Instead of hardcoding a specific (patch) release, you can reference major versions. By referencing only the major version, you ensure that you always have the latest features and security patches within that release cycle, without manually downloading new binaries.

* `tailwindcss@4`: Points to the latest stable `v4.x.x`.
* `tailwindcss@3`: Points to the latest stable `v3.x.x`.

mise doesn't just "install and forget". It allows you to keep your binaries fresh with simple commands. To see if a newer version is available for your pinned major version:

```none
mise outdated
```

If you are using `@4` and Tailwind releases `4.0.1`, you can upgrade simply by running:

```none
# Upgrades all managed tools to their latest resolved version
mise upgrade

# Upgrade only TailwindCSS
mise upgrade tailwindcss
```

This means you can use v4 as your global default, while reverting to v3 on a per-project basis - and you can always target the latest v3 release.

```none
mise use -g tailwindcss@4
```

If you have an older project that requires TailwindCSS v3, simply run this inside the project folder:

```none
mise use tailwindcss@3
```

This creates a `.mise.toml` file. Every time you enter this folder, mise will ensure the `tailwindcss` command points to v3, while the rest of your system stays on v4.

References:
* https://github.com/tailwindlabs/tailwindcss/releases
* https://github.com/jdx/mise
* https://github.com/houseabsolute/ubi
* https://github.com/verzly/tailwindcss
