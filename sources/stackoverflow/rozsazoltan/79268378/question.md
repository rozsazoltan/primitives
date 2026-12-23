# Stack Overflow Question 79268378

- Question ID: 79268378
- Title: Attribute Content property doesn't work properly in Tailwind
- URL: https://stackoverflow.com/questions/79268378/attribute-content-property-doesnt-work-properly-in-tailwind
- Question author: Mostafa Hosseini
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to add some paragraph in the content, when I hover to the element in Tailwind CSS. Here is my code:

```js
const myText = "This a Paragraph for Testing css Tailwind";
```
```html
<div className='bg-blue-700 hover:after:content-[attr(myText)] hover:after:text-[30px]'>
  Before
</div>
```

However, it doesn't work. How can I a long paragraph instead writing `This_is_Paragraph_...`
