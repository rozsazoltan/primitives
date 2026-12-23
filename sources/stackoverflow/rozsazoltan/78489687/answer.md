# Stack Overflow Question 78489687 — Answers

- Question ID: 78489687
- Question title: How to remove global npm packge?
- Question URL: https://stackoverflow.com/questions/78489687/how-to-remove-global-npm-packge
- Question author: Julien
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78490184
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78489687/how-to-remove-global-npm-packge/78490184#78490184
- Question author: Julien

### Answer Markdown

Source: [Uninstalling global packages (docs.npmjs.com)](https://docs.npmjs.com/uninstalling-packages-and-dependencies#uninstalling-global-packages)

> To uninstall an unscoped global package, on the command line, **use the `uninstall` command with the `-g` flag**. Include the scope if the package is scoped.
> 
> Unscoped package
> ```
> npm uninstall -g <package_name>
> ```
> Scoped package
> ```
> npm uninstall -g <@scope/package_name>
> ```
> Example
> For example, to uninstall a package called jshint, run:
> ```
> npm uninstall -g jshint
> ```

So, as it is also clearly visible from the documentation, **there is no need to specify a version number when uninstalling**. This is logical too, since only one specific version can be installed from one package, so why should it be necessary to specify? **Simply omit the version number for uninstallation**.

```
npm uninstall -g @angular/cli
```
