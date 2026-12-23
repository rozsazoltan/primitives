# Stack Overflow Question 79776708 — Answers

- Question ID: 79776708
- Question title: Is it legal to use `sr-only` classname in tailwind?
- Question URL: https://stackoverflow.com/questions/79776708/is-it-legal-to-use-sr-only-classname-in-tailwind
- Question author: dan kim
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79776745
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79776708/is-it-legal-to-use-sr-only-classname-in-tailwind/79776745#79776745
- Question author: dan kim

### Answer Markdown

Yes, it's perfectly legal as long as you're not trying to manipulate how search engines interpret your page. The mentioned Google algorithm compares this to the other keywords on the page, and can flag as spam if the content is completely hidden but contains irrelevant keywords.

* https://developers.google.com/search/docs/essentials/spam-policies#hidden-text-and-links
* https://developers.google.com/search/docs/essentials/spam-policies#cloaking

> There are many web design elements today that utilize showing and hiding content in a dynamic way to improve user experience; **these elements don't violate our policies**:
> 
> * Accordion or tabbed content that toggle between hiding and showing additional content
> * Slideshow or slider that cycles between several images or text paragraphs
> * Tooltip or similar text that displays additional content when users interact with over an element
> * **Text that's only accessible to screen readers and is intended to improve the experience for those using screen readers**
