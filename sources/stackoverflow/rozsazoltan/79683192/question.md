# Stack Overflow Question 79683192

- Question ID: 79683192
- Title: Where do I add styles when working with Tailwind 4 and Rails 8
- URL: https://stackoverflow.com/questions/79683192/where-do-i-add-styles-when-working-with-tailwind-4-and-rails-8
- Question author: EastsideDev
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Environment:

    Rails 8
    Tailwinds 4

I have the following:

tailwind.config.js file:
```
module.exports = {
  content: [
    './app/views/**/*.{html,erb,slim}',
    './app/helpers/**/*.rb',
    './app/assets/javascripts/**/*.js',
    './app/components/**/*.{rb,html,erb,slim}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
} 
```

Procfile.dev

```
web: bin/rails server
css: bin/rails tailwindcss:watch
```

app/assets/stylesheets/application.css

```
/*
 * This is a manifest file that'll be compiled into application.css.
 *
 * With Propshaft, assets are served efficiently without preprocessing steps. You can still include
 * application-wide styles in this file, but keep in mind that CSS precedence will follow the standard
 * cascading order, meaning styles declared later in the document or manifest will override earlier ones,
 * depending on specificity.
 *
 * Consider organizing styles into separate files for maintainability.
 */
```

app/assets/tailwind/application.css

```
@import "tailwindcss";
@import "/notices/notices.css";
```

app/assets/tailwind/notices/notices.css

```
/* Flash Messages */
.flash-success {
    @apply fixed top-4 right-4 z-50 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded shadow-lg;
}

.flash-error {
    @apply fixed top-4 right-4 z-50 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded shadow-lg;
}
```

app/views/layouts/application.html.slim

```
doctype html
html lang="en"
  head
    title = content_for(:title) || t("application.title")
    meta name="viewport" content="width=device-width,initial-scale=1"
      meta name="apple-mobile-web-app-capable" content="yes"
      meta name="mobile-web-app-capable" content="yes"
      = stylesheet_link_tag "application", "data-turbo-track": "reload"
      = javascript_importmap_tags
      = csrf_meta_tags
      = csp_meta_tag

      = yield :head

     / Enable PWA manifest for installable apps (make sure to enable in config/routes.rb too!)
     / = tag.link rel: "manifest", href: pwa_manifest_path(format: :json)

    link rel="icon" href="/icon.png" type="image/png"
    link rel="icon" href="/icon.svg" type="image/svg+xml"
    link rel="apple-touch-icon" href="/icon.png"

  body
    = render_flash_messages

    main.container.mx-auto.mt-28.px-5.flex
      = yield
```

But when I do: bin/dev, I get the following error message:

```
Error: Can't resolve 'notices/notices.css' in 'rails8-auth-base/app/assets/tailwind'
```

I've looked up how to add tailwind to a rails 8 app, and the syntax I'm using is what is recommended.

Any ideas?
