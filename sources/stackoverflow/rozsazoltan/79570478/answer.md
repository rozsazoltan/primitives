# Stack Overflow Question 79570478 — Answers

- Question ID: 79570478
- Question title: How to resolve CSFR-TOKEN mismatch in Inertia.js?
- Question URL: https://stackoverflow.com/questions/79570478/how-to-resolve-csfr-token-mismatch-in-inertia-js
- Question author: Himel shipu
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79570499
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79570478/how-to-resolve-csfr-token-mismatch-in-inertia-js/79570499#79570499
- Question author: Himel shipu

### Answer Markdown

### How to manage automatically

> Laravel automatically includes the proper CSRF token when making requests via Inertia or Axios. However, if you're using Laravel, be sure to omit the csrf-token meta tag from your project, as this will prevent the CSRF token from refreshing properly.

So in Laravel, you only need to declare the meta tag named csrf-token on every page. Your task is to place the following meta tag in the `<head>` section of the appropriate page:

```html
<meta name="csrf-token" content="{{ csrf_token() }}">
```

Later, you can manually extract the content of the meta tag and pass it as a header in a request.

```js
document.querySelector('meta[name="csrf-token"]').getAttribute('content')
```

* [CSRF protection: X-CSRF-TOKEN](https://laravel.com/docs/12.x/csrf#csrf-x-csrf-token) - Laravel Docs
* [CSRF protection](https://inertiajs.com/csrf-protection) - Inertia.js Docs


### How to manage manually

> However, if you need to handle CSRF protection manually, one approach is to include the CSRF token as a prop on every response. You can then use the token when making Inertia requests.

```js
import { useForm } from '@inertiajs/vue3'

const form = useForm({
  _token: page.props.csrf_token,
  email: null,
  password: null,
  remember: false,
})

form.post('/login')
```

* [CSRF protection](https://inertiajs.com/csrf-protection) - Inertia.js Docs
* [Form helper](https://inertiajs.com/forms) - Inertia.js Docs
