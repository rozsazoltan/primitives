# Stack Overflow Question 79431870

- Question ID: 79431870
- Title: VSCode Misinterprets SASS Interpolation Syntax with `@apply`, Showing False Validation Errors
- URL: https://stackoverflow.com/questions/79431870/vscode-misinterprets-sass-interpolation-syntax-with-apply-showing-false-vali
- Question author: Alex Pappas
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using Tailwind with SASS, which requires interpolation when using `!important` inside `@apply`. See the [documentation](https://v3.tailwindcss.com/docs/using-with-preprocessors#sass).

However, VSCode seems to misinterpret this syntax combination, displaying a red error indicator with the message:
```cmd
at-rule or selector expectedscss(css-ruleorselectorexpected)
```

Works perfectly fine—it’s just an IDE-level false error. Still, the red squiggly lines and red file indicators are annoying.

```css
/* ❌ Works perfectly fine with a false error on the IDE level only */
.center-h {
  @apply my-0 mx-auto #{!important};
} //at-rule or selector expectedscss(css-ruleorselectorexpected)
```

###### Important Considerations:

 * [Disabling validation](https://github.com/tailwindlabs/tailwindcss-intellisense/issues/718#issuecomment-1463834277)  in VSCode is only a workaround, not a true solution.
 * This is not specifically a linter issue, which can be [disabled](https://github.com/tailwindlabs/tailwindcss/discussions/11267?sort=top#discussioncomment-6001060) as well (still a workaround nonetheless) 
 * Because of these factors, this is **not a duplicate question**, as the issue remains unresolved.


##### Is there a proper way to resolve this without merely suppressing the error?
