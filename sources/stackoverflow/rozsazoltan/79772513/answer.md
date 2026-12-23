# Stack Overflow Question 79772513 — Answers

- Question ID: 79772513
- Question title: How to force css-variables to recalculate?
- Question URL: https://stackoverflow.com/questions/79772513/how-to-force-css-variables-to-recalculate
- Question author: Alexandroppolus
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79772534
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79772513/how-to-force-css-variables-to-recalculate/79772534#79772534
- Question author: Alexandroppolus

### Answer Markdown

[Quentin fully answered the question](https://stackoverflow.com/a/79772516/15167500), but I'd like to show an example from a different perspective to [explain why I think the behavior you expect is inconsistent](https://stackoverflow.com/questions/79772513/how-to-force-css-variables-to-recalculate/79772534#comment140754302_79772513).

I'll use JavaScript as the programming language example, where I want to demonstrate the same order of variable declarations. The new variable `b` does not depend on the variable `a` that provided its value (unless there's some kind of reactivity between them, which there isn't by default).

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    let a = "green";
    let b = a;
    a = "red";
    console.log(b); // green (not red)

<!-- end snippet -->

So, when `--bg` was already defined in `.parent`, and in `.child` you only overrode `--color`, not `--bg`. It's not consistent to try to have `--bg` follow changes to `--color`. It's like defining a non-reactive variable in any programming language.
