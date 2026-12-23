# Stack Overflow Question 79524003

- Question ID: 79524003
- Title: How can the listing of many repetitive identical height and width class names be shortened?
- URL: https://stackoverflow.com/questions/79524003/how-can-the-listing-of-many-repetitive-identical-height-and-width-class-names-be
- Question author: Moosa Haroon
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

```html
<Image
  src={"/insta.png"}
  alt="Instagram"
  width={24} height={24}
  className="
    cursor-pointer
    2xl:h-8 2xl:w-8  md:h-6 md:w-6  sm:h-4 sm:w-4
  "
/>
```

Instead of repeatedly mentioning `2xl:h-8` and `2xl:w-8`, you can combine both classes into one using `group` or a custom utility class in Tailwind CSS.  
  
  
I want to know if there is any other shortened way to give responsiveness rather than this. This is taking too much time and `config.js` is not implementing here as well. Kindly developers, help me here and suggest some pros and cons as well.
