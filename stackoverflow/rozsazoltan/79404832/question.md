# Stack Overflow Question 79404832

- Question ID: 79404832
- Title: Why TypeScript complains on concatonation of string | number types with (+)
- URL: https://stackoverflow.com/questions/79404832/why-typescript-complains-on-concatonation-of-string-number-types-with
- Question author: Md. A. Apu
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Trying to create a function that'll add 2 numbers or concatenate 2 strings like the following.
```typescript
type Add = <T extends string | number>(a: T, b: T) => T;

const add: Add = (a, b) => {
  if (typeof a === 'string' && typeof b === 'string') {
    return a + b;
  }

  return a + b; // why is this error?, where we've 2 types & we've checked one so only one type is remaining
}
const result = add('a', 'b');
```
[Playground Link][1]

When there are `string` & `number` types and I've checked one type, why is TypeScript complaining about the other type?

```json
// tsconfig.json
"compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "esModuleInterop": true,
    "jsx": "preserve",
    "jsxImportSource": "solid-js",
    "allowJs": true,
    "noEmit": true,
    "strict": true,
    "noImplicitAny": true,
    "types": ["vinxi/types/client", "bun-types"],
    "isolatedModules": true,
    "paths": {
      "~/*": ["./src/*"]
    }
  }
```


  [1]: https://www.typescriptlang.org/es/play/?#code/C4TwDgpgBAggJnKBeKAeAKlCAPYEB2cAzlEcAE4CW+A5lAD5T4CuAtgEYTkB8AFAIYAuKOgA0UdsPQBKZNxEBuAFBKAxgHt8ZKPwTD4iFAPHtZSeQG8lUKJQBmUXqEjqH-ZEhQByMlVpeoADJAqGcIVwkPb19qGi9ZKxsbcghgZnJ8HSgAagllGwBfFWTU9Mz3XPYFKAB6GqgAdwALEFsSYCbKEi5ydXIAfnFmrmgGiC8AN2gAJlDwCBIQscnoVSaIVQBrCERNaCJ1KE0AG1a9ucg2qBTWfmpYpSKNLWBrheZj15RdOF4vfi84i87HiCiAA
