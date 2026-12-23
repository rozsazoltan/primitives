# Stack Overflow Question 79706823

- Question ID: 79706823
- Title: Is using shadow-[...] the right way to create a custom box-shadow with spread in Tailwind?
- URL: https://stackoverflow.com/questions/79706823/is-using-shadow-the-right-way-to-create-a-custom-box-shadow-with-spread-in
- Question author: idknojust
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm building a layout where a button has a drop shadow with the following values:

    X: 0  
    Y: 1  
    Blur: 8  
    Spread: 8  
    Color: rgba(2, 2, 2, 1)

To implement this, I used a custom utility in Tailwind like this:

    <button class="bg-[#fdfdfd] py-[27px] px-[30px] rounded-xl shadow-[0_1px_8px_8px_rgba(0,0,0,0.05)]">

It seems to work visually, but I'm wondering - is this the correct or recommended way to create such a shadow in Tailwind?

Or are there other approaches I should consider (e.g. using pseudo-elements, multiple layers, or custom CSS)?


Also I noticed that even when I reduce the alpha value, the shadow still feels a bit heavier than in the original layout. But that's not a huge issue, just curious if browser rendering could be affecting it.
