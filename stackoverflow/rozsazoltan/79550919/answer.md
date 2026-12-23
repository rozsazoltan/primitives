# Stack Overflow Question 79550919 — Answers

- Question ID: 79550919
- Question title: Custom local font works locally in Next.js but not on Vercel deployment
- Question URL: https://stackoverflow.com/questions/79550919/custom-local-font-works-locally-in-next-js-but-not-on-vercel-deployment
- Question author: John Han
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79551119
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79550919/custom-local-font-works-locally-in-next-js-but-not-on-vercel-deployment/79551119#79551119
- Question author: John Han

### Answer Markdown

In the case of relative paths, the developer and production paths are usually different. You have the option (`process.env.NODE_ENV`) to set the path based on the Node.js runtime type, so when you build a product in production mode, a different path will be applied than during development.

* [Node.js, the difference between development and production](https://nodejs.org/en/learn/getting-started/nodejs-the-difference-between-development-and-production) - Node.js Learn
* [Environment variables: Good to know](https://nextjs.org/docs/pages/building-your-application/configuring/environment-variables#good-to-know) - Next.js Docs

```js
const pretendard = localFont({
  src: process.env.NODE_ENV === "production" 
    ? "/fonts/PretendardVariable.woff2" 
    : "../../public/fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});
```

**Note**: _Since I am not familiar with your project, I do not know the full path, but of course, make sure to check the correct relative path in production. I assume that in production, the default starting point should be the `public` folder, and there is no need to navigate into it._

<br>

I'm not an experienced Next.js user, but you should still be able to access your `public` folder in development mode if you start the URL with `/` instead of `./`. This way, it would work in both production and development environments.

* [Optimizing: Static Assets](https://nextjs.org/docs/pages/building-your-application/optimizing/static-assets) - Next.js Docs
* [How to use self-hosted fonts face using Next.js?](https://stackoverflow.com/a/70920009/15167500) - StackOverflow

```js
const pretendard = localFont({
  src: "/fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});
```
