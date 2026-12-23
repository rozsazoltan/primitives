# Stack Overflow Question 65953801

- Question ID: 65953801
- Title: How to implement the last-child using Tailwind?
- URL: https://stackoverflow.com/questions/65953801/how-to-implement-the-last-child-using-tailwind
- Question author: Diego Oriani
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have tried without success to implement the prefix `last:` as shown in the Tailwind CSS documentation. Can anyone point out what I am doing wrong? I cannot make this work.

```
{items.map((item, i) => {
  return (
    <li
      key={i.toString()}
      v-for="(item, i) in items"
      className="pb-sm xl:pb-md last:pb-0" // This is the problematic fellow!
    >
      <div className="grid grid-cols-12">
        <div className="col-start-2 col-span-10 md:col-start-2 md:col-span-8  pb-2 sm:pb-xs md:pb-xs lg:pb-xs xl:pb-0">
          <div className="serif text-h5 xl:text-h4 lg:text-h4 md:text-h4 leading-snug xl:leading-tight lg:leading-tight md:leading-snug">
            {item}
          </div>
        </div>
        <div className="col-start-2 col-span-10 sm:col-start-5 sm:col-span-6 md:col-start-5 md:col-span-6 lg:col-start-5 lg:col-span-6 xl:col-start-5 xl:col-span-3 pb-xs sm:pb-xs">
          <div className="text-p sm:text-p">{description[i]}</div>
        </div>
      </div>
    </li>
  )
})}
```
