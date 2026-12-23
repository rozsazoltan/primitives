# Stack Overflow Question 66931102

- Question ID: 66931102
- Title: How can I implement a multi-language switch in Nuxt?
- URL: https://stackoverflow.com/questions/66931102/how-can-i-implement-a-multi-language-switch-in-nuxt
- Question author: Chang Day
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In my current project, **I'm developing a multi-language site using nuxt.js. While the `i18n` solution is available, my approach doesn't focus on translating English terms into Spanish or other languages. My goal is to build separate pages for each language within dedicated directories.** The default language will be English, and I plan to create a directory named `es` to host all the Spanish pages. This directory might have the following structure:

```
pages
├── index.vue
├── somepage.vue
└── es
    ├── index.vue
    └── somepage.vue
```

The **default English pages** are accessible through `example.com` and `example.com/somepage`, while the **equivalent Spanish homepag and pages** are accessed via `example.com/es` and `example.com/es/somepage`.

My main query is: **How can I integrate a language-switching dropdown for users?** Your assistance in resolving this matter would be highly appreciated. Despite conducting thorough online research, **most of the solutions I came across were related to i18n**. Can i18n handle this specific scenario, or is there an alternative approach? Thank you in advance for your help.
