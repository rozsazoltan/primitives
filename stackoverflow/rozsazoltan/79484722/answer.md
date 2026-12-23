# Stack Overflow Question 79484722 — Answers

- Question ID: 79484722
- Question title: Error with React-TailwindCSS Datepicker in React 18: Cannot read properties of undefined
- Question URL: https://stackoverflow.com/questions/79484722/error-with-react-tailwindcss-datepicker-in-react-18-cannot-read-properties-of-u
- Question author: D Binara
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79484785
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79484722/error-with-react-tailwindcss-datepicker-in-react-18-cannot-read-properties-of-u/79484785#79484785
- Question author: D Binara

### Answer Markdown

Related: [`onesine/react-tailwindcss-datepicker` issue #300](https://github.com/onesine/react-tailwindcss-datepicker/issues/300)

In theory, version 1.7.3 should also work. In this case, I can imagine that you might have accidentally installed version 2.0.0 at first, or possibly 1.7.4 (which has since been removed a few weeks ago). If so, delete your lock file and the node_modules folder, then reinstall version 1.7.3.

> I'm going to release a major version, i.e. version 2.0.0, and unpublish version 1.7.4.
> <hr>
>
> Source: [onesite's comment from issue #300](https://github.com/onesine/react-tailwindcss-datepicker/issues/300#issuecomment-2633708909)

If that doesn't help, and if you are using React 18, it is recommended to use version 1.7.2.

```
npm install react-tailwindcss-datepicker@1.7.2
```

Otherwise, to fix the issue, you need to migrate the entire project to React 19 and use the new react-tailwindcss-datepicker v2 version.
