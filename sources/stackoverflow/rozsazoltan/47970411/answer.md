# Stack Overflow Question 47970411 — Answers

- Question ID: 47970411
- Question title: Reload routes not working with Vue Router
- Question URL: https://stackoverflow.com/questions/47970411/reload-routes-not-working-with-vue-router
- Question author: BeeLee
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79408532
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/47970411/reload-routes-not-working-with-vue-router/79408532#79408532
- Question author: BeeLee

### Answer Markdown

As mentioned earlier, the Vue Router documentation also states that on your own web server, you need to redirect all incoming requests to a single file—the index.html file of your Vue project. This way, whether the request is `http://example.com/first-page` or `http://example.com/second-page`, etc., Vue will start running through `index.html`, allowing Vue Router to interpret the current URL and determine whether the `"first"` or `"second"` page has been requested.

### Apache

You can achieve this in different ways depending on the web server you are using. With Apache, the `.htaccess` file is responsible for redirecting incoming requests to the appropriate file. This file should be placed in the folder to which the incoming requests for your domain are directed.

```
<IfModule mod_negotiation.c>
  # Disable MultiViews to prevent content negotiation issues
  Options -MultiViews
</IfModule>

<IfModule mod_rewrite.c>
  # Enable URL rewriting
  RewriteEngine On
  RewriteBase /

  # Don't rewrite requests for the index.html file
  RewriteRule ^index\.html$ - [L]

  # If the requested file doesn't exist, continue rewriting
  RewriteCond %{REQUEST_FILENAME} !-f
  # If the requested directory doesn't exist, continue rewriting
  RewriteCond %{REQUEST_FILENAME} !-d

  # Redirect all other requests to index.html
  RewriteRule . /index.html [L]
</IfModule>
```

* [`RewriteRule` directive](https://httpd.apache.org/docs/current/mod/mod_rewrite.html#rewriterule) - Apache Docs
* [Apache redirect rules](https://router.vuejs.org/guide/essentials/history-mode.html#Apache) - Vue Router Docs

### Other

* [nginx](https://router.vuejs.org/guide/essentials/history-mode.html#nginx)
* [Native Node.js](https://router.vuejs.org/guide/essentials/history-mode.html#Native-Node-js)
* [Express with Node.js](https://router.vuejs.org/guide/essentials/history-mode.html#Express-with-Node-js)
* [Internet Information Services (IIS)](https://router.vuejs.org/guide/essentials/history-mode.html#Internet-Information-Services-IIS-)
* [Caddy v2](https://router.vuejs.org/guide/essentials/history-mode.html#Caddy-v2)
* [Caddy v1](https://router.vuejs.org/guide/essentials/history-mode.html#Caddy-v1)
* [Firebase](https://router.vuejs.org/guide/essentials/history-mode.html#Firebase-hosting)
* [Netlify](https://router.vuejs.org/guide/essentials/history-mode.html#Netlify)
* [Vercel](https://router.vuejs.org/guide/essentials/history-mode.html#Vercel)
