# Stack Overflow Question 79631553

- Question ID: 79631553
- Title: Static resource not being hotloaded
- URL: https://stackoverflow.com/questions/79631553/static-resource-not-being-hotloaded
- Question author: Birch
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using tailwindcss version 4 via npx to watch my source files `"../jte/**"` and rebuild the static resource `main.css`. However when it is rebuilt, it will occasionally take a long time to be refreshed in the browser (Created via JTE templates). I am using the spring devtools dependency. I have tried the following:

- Turning off cache in my browser
- Randomly versioning the css file in the template
- `spring.web.resources.chain.cache=false`
- `spring.web.resources.cache.cachecontrol.no-store=true`
- Using arguments in tailwind `--poll` `--watch=always`

I'm not sure if I am allowed to share a minimal project demonstrating this behaviour, but here are the relevant snippets:

```
@import "tailwindcss";
@source "../jte/**";
```

```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/main.css">
    <script defer src="/bundle.js"></script>
    <title>Demo</title>
</head>
<body>
<main>
    <h1 class="bg-fuchsia-100">Hello World</h1>
</main>
</body>
</html>
```
```
{
  "scripts": {
    . . .
    "watch:css": "npx @tailwindcss/cli -i ./style.css -o ../resources/static/main.css --minify --watch --poll"
  },
  "dependencies": {
    "@tailwindcss/cli": "^4.1.6",
    "alpinejs": "^3.14.9",
    "htmx.org": "^2.0.4",
    "tailwindcss": "^4.1.6"
  },
  "devDependencies": {
    "esbuild": "0.25.4",
    "npm-run-all": "^4.1.5"
  }
}
```

Changing the class name, saving and refreshing the browser will sometimes stop working for a long time (Multiple saves/refresh). Saving with an "invalid" tailwindcss class name e.g. `"bg-nonsense-100"` seems to exaggerate the issue and be an easy way to reproduce.

Understandably a bit of a weird question, just a bit of a loss how to progress troubleshooting. Thanks!
