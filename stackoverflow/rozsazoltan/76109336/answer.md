# Stack Overflow Question 76109336 — Answers

- Question ID: 76109336
- Question title: Javascript is not able to load the list of HTML files in Static Website
- Question URL: https://stackoverflow.com/questions/76109336/javascript-is-not-able-to-load-the-list-of-html-files-in-static-website
- Question author: skm
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76110322
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76109336/javascript-is-not-able-to-load-the-list-of-html-files-in-static-website/76110322#76110322
- Question author: skm

### Answer Markdown

The error message you mentioned indicates that the browser is blocking access to a file loaded by Azure Static Web App from the local file system due to the absence of the `Access-Control-Allow-Origin` header. This happens because of the `CORS` (Cross-Origin Resource Sharing) specification, which prevents browsers from accessing resources from other origins (such as different domains or file systems) without permission from the server.

**Using Azure, you [can set up global headers](https://learn.microsoft.com/en-us/azure/static-web-apps/configuration#global-headers) to ensure that our requests are sent to the server in accordance with CORS rules.**

Example:
```json
{
  "globalHeaders": {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS"
  }
}
```

I'm not sure why your Azure web app is attempting to load content using the `file://` protocol (see: `file://C:/github...` in error message). This is an incorrect approach for any website, as it only works on a local machine. Unfortunately, I have not had the opportunity to test this behavior on Azure. My answer is solely based on my web development experience.
