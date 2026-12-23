# Stack Overflow Question 79629929 — Answers

- Question ID: 79629929
- Question title: How can I a set different background colors for routes (without layout groups)?
- Question URL: https://stackoverflow.com/questions/79629929/how-can-i-a-set-different-background-colors-for-routes-without-layout-groups
- Question author: eivindml
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79630108
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79629929/how-can-i-a-set-different-background-colors-for-routes-without-layout-groups/79630108#79630108
- Question author: eivindml

### Answer Markdown

> [...]
>
> ### Why don't Server Components have access to the full pathname?
> Similarly, pathname is not available in Server Components but is available in Client Components through the usePathname hook. There are couple of reasons for this:
> * Server Components always render on the server, including for subsequent navigations.
> * Client-side hooks that observe the URL rerender on navigation, making them a good candidate for logic that depends on URL changes.
>
> [...]
> 
> ### Server-side APIs
> | APIs | Where | Usage |
> | --- | --- | --- |
> | [`params`](https://nextjs.org/docs/app/api-reference/file-conventions/page#params-optional) | `page.js` component, `layout.js` component (params above it), `generateMetadata` | Statically or dynamically render a page on the server based on dynamic params. |
> | [`searchParams`](https://nextjs.org/docs/app/api-reference/file-conventions/page#searchparams-optional) | `page.js` component, `generateMetadata` | Render a page on the server based on the search params of the incoming request. Client navigations that update search params will send a new request to the server and cause a re-render. |
> | Parallel Routes | - | Render one or more pages within the same layout simultaneously. The terminating segments (`page.js`) receive complete params and searchParams and can, therefore, be used for server-side UI that depends on the URL, such as breadcrumbs. |
>
> [...]

Read more:
* [`vercel/next.js` #43704 - Server Component + Layout.tsx - Can't access the URL/Pathname](https://github.com/vercel/next.js/issues/43704#issuecomment-2090798307)

The conclusion, then, is that you won't be able to access the route just like that; you need to pass it along as extra data using one of the APIs mentioned above, which adds extra overhead on every page render. Of course, this only applies if the given page requires a unique background color.

Related:
* [`vercel/next.js` **PR #65897** - Add page-context logic (_Fixes #43704_)](https://github.com/vercel/next.js/pull/65897)
* [`vercel/next.js` discuss #42301 - Can I use Server Component with a global Context?](https://github.com/vercel/next.js/discussions/42301)
* [`vercel/next.js` discuss #50405 - Accessing the URL in Server Components](https://github.com/vercel/next.js/discussions/50405)
* [`vercel/next.js` discuss #50575 - Getting the language (locale) info from the URL, [...]](https://github.com/vercel/next.js/discussions/50575)
* [`vercel/next.js` discuss #58862 - Reading params deeply in Server Components](https://github.com/vercel/next.js/discussions/58862)
