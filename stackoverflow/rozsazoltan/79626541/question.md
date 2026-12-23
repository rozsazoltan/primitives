# Stack Overflow Question 79626541

- Question ID: 79626541
- Title: FilamentPHP cannot find module tailwind.config.preset with TailwindCSS v4
- URL: https://stackoverflow.com/questions/79626541/filamentphp-cannot-find-module-tailwind-config-preset-with-tailwindcss-v4
- Question author: subIT
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

When running `npm run build` locally everything works fine. 
But running it with the same code on my server via nixpacks it fails via 

> [vite:css] [postcss] Cannot find module
> './vendor/filament/support/tailwind.config.preset'
.



    [vite:css] [postcss] Cannot find module './vendor/filament/support/tailwind.config.preset'
    Require stack:
    - /app/tailwind.config.js
    file: /app/resources/css/app.css:undefined:NaN
         at Function._resolveFilename (node:internal/modules/cjs/loader:1249:15)
         at Function.resolve (node:internal/modules/helpers:148:19)
         at _resolve (/app/node_modules/tailwindcss/node_modules/jiti/dist/jiti.js:1:246378)
         at jiti (/app/node_modules/tailwindcss/node_modules/jiti/dist/jiti.js:1:249092)
         at /app/tailwind.config.js:1:260
         at evalModule (/app/node_modules/tailwindcss/node_modules/jiti/dist/jiti.js:1:251913)
         at jiti (/app/node_modules/tailwindcss/node_modules/jiti/dist/jiti.js:1:249841)
         at /app/node_modules/tailwindcss/lib/lib/load-config.js:52:26
         at loadConfig (/app/node_modules/tailwindcss/lib/lib/load-config.js:62:6)
         at getTailwindConfig (/app/node_modules/tailwindcss/lib/lib/setupTrackingContext.js:71:116)
    ERROR: process "/bin/bash -ol pipefail -c npm run build" did not complete successfully: exit code: 1

This is my tailwind.config.js in the root directory:

    import preset from './vendor/filament/support/tailwind.config.preset'
    
    export default {
        presets: [preset],
        content: [
            './app/Filament/**/*.php',
            './resources/views/filament/**/*.blade.php',
            './vendor/filament/**/*.blade.php',
        ],
    }

These are my package.json dependencies:

    "dependencies": {
            "@tailwindcss/vite": "^4.1.7",
            "axios": "1.9.0",
            "concurrently": "^9.1.2",
            "laravel-vite-plugin": "^1.2.0",
            "postcss-selector-parser": "^7.1.0",
            "vite": "6.3.5"
        },
        "optionalDependencies": {
            "@rollup/rollup-linux-x64-gnu": "4.40.2",
            "@tailwindcss/oxide-linux-x64-gnu": "^4.1.7",
            "lightningcss-linux-x64-gnu": "^1.30.1"
        },
        "devDependencies": {
            "@tailwindcss/forms": "^0.5.10",
            "@tailwindcss/typography": "^0.5.16",
            "autoprefixer": "^10.4.21",
            "postcss": "^8.5.3",
            "postcss-nesting": "^13.0.1",
            "tailwindcss": "^3.4.17"
        },

And these are my composer.json dependencies

    "require": {
            "php": "^8.4",
            "filament/filament": "3.3",
            "laravel/framework": "^12.0",
            "laravel/tinker": "^2.10.1",
            "livewire/flux": "^2.1.1",
            "livewire/volt": "^1.7.0"
        },
        "require-dev": {
            "fakerphp/faker": "^1.23",
            "laravel/pail": "^1.2.2",
            "laravel/pint": "^1.18",
            "laravel/sail": "^1.41",
            "mockery/mockery": "^1.6",
            "nunomaduro/collision": "^8.6",
            "pestphp/pest": "^3.8",
            "pestphp/pest-plugin-laravel": "^3.2"
        },

Locally the dependency of `'./vendor/filament/support/tailwind.config.preset'` can be resolved.
