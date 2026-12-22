# Stack Overflow Question 79779356

- Question ID: 79779356
- Title: @layer base is used but no matching @tailwind base directive is present
- URL: https://stackoverflow.com/questions/79779356/layer-base-is-used-but-no-matching-tailwind-base-directive-is-present
- Question author: Piszczek
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm having issue with tailwindcss 4. On fresh new project when I run the app the error occurs:

```
C:/Users/Maxima/Desktop/System_obslugi_praktyk/src/app.css:45:1: @layer base is used but no matching @tailwind base directive is present.
Plugin: vite:css
File: C:/Users/Maxima/Desktop/System_obslugi_praktyk/src/app.css:45:0
at Input.error (C:\\Users\\Maxima\\Desktop\\System_obslugi_praktyk\\node_modules\\postcss\\lib\\input.js:135:16)
at AtRule.error (C:\\Users\\Maxima\\Desktop\\System_obslugi_praktyk\\node_modules\\postcss\\lib\\node.js:146:32)
at normalizeTailwindDirectives (C:\\Users\\Maxima\\node_modules\\tailwindcss\\lib\\lib\\normalizeTailwindDirectives.js:72:32)
at C:\\Users\\Maxima\\node_modules\\tailwindcss\\lib\\processTailwindFeatures.js:29:98
at plugins (C:\\Users\\Maxima\\node_modules\\tailwindcss\\lib\\plugin.js:38:69)
at LazyResult.runOnRoot (C:\\Users\\Maxima\\Desktop\\System_obslugi_praktyk\\node_modules\\postcss\\lib\\lazy-result.js:361:16)
at LazyResult.runAsync (C:\\Users\\Maxima\\Desktop\\System_obslugi_praktyk\\node_modules\\postcss\\lib\\lazy-result.js:290:26)
at LazyResult.async (C:\\Users\\Maxima\\Desktop\\System_obslugi_praktyk\\node_modules\\postcss\\lib\\lazy-result.js:192:30)
at LazyResult.then (C:\\Users\\Maxima\\Desktop\\System_obslugi_praktyk\\node_modules\\postcss\\lib\\lazy-result.js:436:17)
```

app.css file:
```
@import "tailwindcss";
```

package.json file:
```
{ 
"name": "system-obslugi-praktyk", 
"private": true, 
"version": "0.0.1", 
"type": "module", 
"scripts": { 
  "dev": "vite dev", 
  "build": "vite build", 
  "preview": "vite preview", 
  "prepare": "svelte-kit sync || echo ''", 
  "check": "svelte-kit sync && svelte-check --tsconfig ./tsconfig.json", 
  "check:watch": "svelte-kit sync && svelte-check --tsconfig ./tsconfig.json --watch", 
  "format": "prettier --write .", 
  "lint": "prettier --check . && eslint ." 
}, 
"devDependencies": { 
  "@eslint/compat": "^1.2.5", 
  "@eslint/js": "^9.18.0", 
  "@sveltejs/adapter-auto": "^6.0.0", 
  "@sveltejs/kit": "^2.22.0", 
  "@sveltejs/vite-plugin-svelte": "^6.0.0", 
  "eslint": "^9.18.0", 
  "eslint-config-prettier": "^10.0.1", 
  "eslint-plugin-svelte": "^3.0.0", 
  "globals": "^16.0.0", 
  "prettier": "^3.4.2", 
  "prettier-plugin-svelte": "^3.3.3", 
  "prisma": "^6.16.2", 
  "svelte": "^5.0.0", 
  "svelte-check": "^4.0.0", 
  "typescript": "^5.0.0", 
  "typescript-eslint": "^8.20.0", 
  "vite": "^7.0.4" 
}, 
"dependencies": { 
  "@prisma/client": "^6.16.2", 
  "@tailwindcss/vite": "^4.1.13", 
  "tailwindcss": "^4.1.13" 
} 
}
```

I tried removing node_modules folder and package-lock.json,

I reinstalled Node.js,

On other pc the same project works fine,

The error says that @layer base is used in app.css but there is no such line
