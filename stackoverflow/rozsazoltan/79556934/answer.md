# Stack Overflow Question 79556934 — Answers

- Question ID: 79556934
- Question title: Error to build React Native + Expo + Nativewind app. Error: Cannot find module 'nativewind/metro'
- Question URL: https://stackoverflow.com/questions/79556934/error-to-build-react-native-expo-nativewind-app-error-cannot-find-module
- Question author: ShivamQmr
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79557365
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79556934/error-to-build-react-native-expo-nativewind-app-error-cannot-find-module/79557365#79557365
- Question author: ShivamQmr

### Answer Markdown

### Problem

> ```json
> {
>   "dependencies": {
>     "nativewind": "^2.0.11",
>   },
> }
> ```

You installed `nativewind` v2.0.11. This version didn’t include the `nativewind/metro` or `nativewind/preset` exports.

### Solution

To use those, you need at least v4.0.0.

```none
npm install nativewind@4
```

* [`nativewind` v2.0.11](https://www.npmjs.com/package/nativewind/v/2.0.11?activeTab=code) - npmjs.com
* [`nativewind` v4.1.23 (current latest)](https://www.npmjs.com/package/nativewind/v/4.1.23?activeTab=code) - npmjs.com

Related:
* [What's new features from v4?](https://www.nativewind.dev/blog/announcement-nativewind-v4) - NativeWind Blog
* [`nativewind/nativewind/expo-router` - official example](https://github.com/nativewind/nativewind/tree/main/examples/expo-router) - GitHub
* [`expo-starter/expo-local-first-template` - template with NativeWind v4](https://github.com/expo-starter/expo-local-first-template/tree/09a40dd621dda7558afebb4c12e4a82ea7990c72) - GitHub
