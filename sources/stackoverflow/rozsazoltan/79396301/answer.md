# Stack Overflow Question 79396301 — Answers

- Question ID: 79396301
- Question title: How can I pass parameters to a TailwindCSS plugin in a CSS-first configuration?
- Question URL: https://stackoverflow.com/questions/79396301/how-can-i-pass-parameters-to-a-tailwindcss-plugin-in-a-css-first-configuration
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79396352
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79396301/how-can-i-pass-parameters-to-a-tailwindcss-plugin-in-a-css-first-configuration/79396352#79396352
- Question author: rozsazoltan

### Answer Markdown

* [`tailwindlabs/tailwindcss` PR #14264: Support plugin options in CSS](https://github.com/tailwindlabs/tailwindcss/pull/14264)

> ```css
> @plugin "@tailwindcss/forms" {
>   strategy: base;
> }
> ```
> 
> For example, in the following plugin definition, the options that are passed to the plugin will be the correct types:
> 
> * `debug` will be the boolean value `true`
> * `threshold` will be the number `0.5`
> * `message` will be the string `"Hello world"`
> * `features` will be the array `["base", "responsive"]`
> ```
> @plugin "my-plugin" {
>   debug: false;
>   threshold: 0.5;
>   message: Hello world;
>   features: base, responsive;
> }
> ```

Example for all types: 

```css
@plugin "my-plugin" {
  is-null: null;
  is-true: true;
  is-false: false;
  is-int: 1234567;
  is-float: 1.35;
  is-sci: 1.35e-5;
  is-str-null: 'null';
  is-str-true: 'true';
  is-str-false: 'false';
  is-str-int: '1234567';
  is-str-float: '1.35';
  is-str-sci: '1.35e-5';
  is-arr: foo, bar;
  is-arr-mixed: null, true, false, 1234567, 1.35, foo, 'bar', 'true';
}     
```

* [`tailwindlabs/tailwindcss` #15997](https://github.com/tailwindlabs/tailwindcss/discussions/15997#discussioncomment-11993856)

> We're going to add this to the docs too.

Specific answer to the question example:

```css
@import "tailwindcss";

@plugin "myPluginName" {
  custom: true;
};
```
