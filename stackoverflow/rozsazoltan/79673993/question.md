# Stack Overflow Question 79673993

- Question ID: 79673993
- Title: chakra-ui overwrites TailwindCSS utilities/classes
- URL: https://stackoverflow.com/questions/79673993/chakra-ui-overwrites-tailwindcss-utilities-classes
- Question author: ok i
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

So the prop `value={defaultSystem}` in the `ChakraProvider` it overwrite the styles from the TailwindCSS classes even in normal tags not a Chakra component.

Example**
```
<ChakraProvider value={defaultSystem}>
   <div className="mx-2 p-4 text-4xl">text</div>
</ChakraProvider>
```

These classes don't work, I have to make them important. But classes like `bg-*`, `hidden` and other works fine. I don't know if there is any other classes doesn't work but I noticed the `padding`, `margin`, text-size don't work even on normal tags.
