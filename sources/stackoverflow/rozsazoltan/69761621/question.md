# Stack Overflow Question 69761621

- Question ID: 69761621
- Title: PostCSS error "tailwindcss requires PostCSS 8" when npm start
- URL: https://stackoverflow.com/questions/69761621/postcss-error-tailwindcss-requires-postcss-8-when-npm-start
- Question author: Chi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

My project keeps getting the error `PostCSS plugin tailwindcss requires PostCSS 8` when `npm start`.

[This case][1] is the same, but now it's old and nothing works. PostCSS 8 now should be compatible with Tailwind and CRA, so I installed the latest versions but returns the same error. I got stuck here for almost 3days, so I'd appreciate any suggestions or comments!

What I tried (but never worked): 
- Downgraded to compatible versions of `tailwindcss/postcss7-compat": "^2.2.17”`, `PostCSS ^7.0.39` and `autoprefixer": "^9.8.8`
- Upgraded to the latest version of `tailwindcss:"^2.2.17"`, `autoprefixer:"^10.4.0"`, and `PostCSS ^8.3.11`
- Upgraded `node v16.13.0`,`craco: "^6.4.0"`, and `react-scripts:"^4.0.3"`. 
- Added `--openssl-legacy-provider` in start script
- Deleted package-lock.json, yarn-lock.json, node-modules, and `npm install`
- Restarted VScode and browser multiple times.

```json
{
  "dependencies": {
    "@craco/craco": "^6.4.0",
    "@heroicons/react": "^1.0.4",
    "@types/react-router-dom": "^5.1.8",
    "autoprefixer": "^10.4.0",
    "axios": "^0.24.0",
    "classnames": "^2.3.1",
    "cra-template-typescript": "1.1.2",
    "postcss": "^8.3.11",
    "react": "^17.0.2",
    "react-dom": "^17.0.2",
    "react-router-dom": "^5.2.0",
    "react-scripts": "^4.0.3",
    "react-textarea-autosize": "^8.3.3",
    "react-transition-group": "^4.4.2",
    "router": "^1.3.5",
    "tailwindcss": "^2.2.17",
    "typescript": "^4.3.5",
    "yarn": "^1.22.17"
  },
  "scripts": {
    "build:tailwind": "tailwindcss build -i src/index.css -o src/index.css",
    "build:css": "postcss src/tailwind.css -o static/dist/tailwind.css",
    "prestart": "npm run build:tailwind",
    "prebuild": "npm run build:tailwind",
    "start": "craco start",
    "build": "craco build",
    "test": "craco test",
    "eject": "react-scripts eject"
  }
```


  [1]: https://stackoverflow.com/questions/64057023/error-postcss-plugin-autoprefixer-requires-postcss-8-update-postcss-or-downgra
