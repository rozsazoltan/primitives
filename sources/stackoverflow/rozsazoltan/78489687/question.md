# Stack Overflow Question 78489687

- Question ID: 78489687
- Title: How to remove global npm packge?
- URL: https://stackoverflow.com/questions/78489687/how-to-remove-global-npm-packge
- Question author: Julien
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm struggling with angular versions and packages. 
I've been trying to uninstall `angular/cli` but not to avail.

### Steps

1. Checking global packages (visible: @angular/cli)
```
> npm ls -g --depth=0

C:\Users\username\AppData\Roaming\npm
+-- @angular/cli@9.0.6
`-- @microsoft/generator-sharepoint@1.18.1
```

2. **Uninstalling `@angular/cli` using the `-g` flag with the uninstall command** - Why not working?
``` 
> npm uninstall -g @angular/cli@9.0.6

up to date in 252ms
```

3. Checking global packages (visible: @angular/cli) --> Removal unsuccessful
```
> npm ls -g --depth=0

C:\Users\username\AppData\Roaming\npm
+-- @angular/cli@9.0.6
`-- @microsoft/generator-sharepoint@1.18.1
```

4. Checks the integrity of the NPM cache
```
> npm cache verify

Cache verified and compressed (~\AppData\Local\npm-cache\_cacache)
Content verified: 639 (25747808 bytes)
Index entries: 639
Finished in 1.829s
```

5. Checking global packages (visible: @angular/cli) --> Removal unsuccessful
```
> npm ls -g --depth=0

C:\Users\username\AppData\Roaming\npm
+-- @angular/cli@9.0.6
`-- @microsoft/generator-sharepoint@1.18.1
```

It seems I can't get rid of this package.
