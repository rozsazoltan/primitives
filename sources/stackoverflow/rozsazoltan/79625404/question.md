# Stack Overflow Question 79625404

- Question ID: 79625404
- Title: I'm facing a Tailwind CSS issue after deploying on Render
- URL: https://stackoverflow.com/questions/79625404/im-facing-a-tailwind-css-issue-after-deploying-on-render
- Question author: shirin es
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

The following code works perfectly when running the project locally and gives me exactly the result I need but for deployment on Render.com doesn't work.

```css
@font-face {
  font-family: "Kodchasan";
  src: url("/src/assets/fonts/Kodchasan-Light.ttf") format("truetype");
  font-weight: normal;
  font-style: normal;
}

@import "tailwindcss";

@theme {
  --font-kodchasan: Kodchasan, "sans-serif";
}
```

I tried this but after deployment, it doesn't render correctly. Alternatively, the version below works in deployment, but the styles appear broken:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@font-face {
  font-family: "Kodchasan";
  src: url("/fonts/Kodchasan-Light.ttf") format("truetype");
  font-weight: normal;
  font-style: normal;
}

body {
  font-family: "Kodchasan", sans-serif;
}
```
