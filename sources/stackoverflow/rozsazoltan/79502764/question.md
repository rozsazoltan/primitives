# Stack Overflow Question 79502764

- Question ID: 79502764
- Title: TailwindCSS v4 hover cannot be applied to child elements
- URL: https://stackoverflow.com/questions/79502764/tailwindcss-v4-hover-cannot-be-applied-to-child-elements
- Question author: 卢佳楠
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to set a different background color for each `li`, like this:

```none
hover:nth-1:bg-black hover:nth-2:bg-blue-800
```

But only the first `li` is affected. Is this a bug, or did I write something wrong?

```js
export default function Page() {
    return (
        <ul className='w-60 h-80 hover:nth-1:bg-black hover:nth-2:bg-blue-800'>
            <li className='w-60 h-80'>aaaaaa</li>
            <li className='w-60 h-80'>bbbbbb</li>
            <li className='w-60 h-80'>ccccc</li>
        </ul>

    )
}
```
