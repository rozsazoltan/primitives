# Stack Overflow Question 79830552 — Answers

- Question ID: 79830552
- Question title: VueJS blank page
- Question URL: https://stackoverflow.com/questions/79830552/vuejs-blank-page
- Question author: Dave33
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79830665
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79830552/vuejs-blank-page/79830665#79830665
- Question author: Dave33

### Answer Markdown

> when I go to `http://192.168.1.32:8888` from a different MacBook on the same network, I get a blank page

Port `8888` only gives access to the Laravel app; Vite runs separately.

You're serving the styles (frontend app; JS and CSS files) on a different port by Vite. Share the Vite port as well, or make Vite reference your network IP address instead of localhost. You can check for 404 (Not Found) and 403 (Forbidden) errors for JS and CSS files in DevTools.

References:
* https://vite.dev/config/server-options
* https://laravel.com/docs/12.x/vite#cors
* https://laravel.com/docs/12.x/vite#correcting-dev-server-urls
