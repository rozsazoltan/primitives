# Stack Overflow Question 79485977 — Answers

- Question ID: 79485977
- Question title: Puppeteer not injecting pageNumbers and totalPages using TailwindCSS
- Question URL: https://stackoverflow.com/questions/79485977/puppeteer-not-injecting-pagenumbers-and-totalpages-using-tailwindcss
- Question author: Mamabologtub
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79486074
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79485977/puppeteer-not-injecting-pagenumbers-and-totalpages-using-tailwindcss/79486074#79486074
- Question author: Mamabologtub

### Answer Markdown

In the absence of other reproductions, I can only provide assistance with positioning.

* [`puppeteer/puppeteer` #5345: How to print pageNumber in pdf Puppeteer?](https://github.com/puppeteer/puppeteer/issues/5345#issuecomment-747325977)

> FWIW, in our case the issue was related to the margins passed in the option. You need to provide a bottom margin for the footer not to be covered by the page data, and if that margin is too small you may experience weird behavior, e.g. the / between pageNumber and totalPages being visible but not the values for those.
> 
> To be clear, we used the following syntax to make the footer work:
> 
> ```js
> await page.pdf({
>   format: 'A4',
>   displayHeaderFooter: true,
>   headerTemplate: ``,
>   footerTemplate: `
>     <div
>       style="border-top: solid 1px #bbb; width: 100%; font-size: 9px;
>       padding: 5px 5px 0; color: #bbb; position: relative;"
>     >
>       <div style="position: absolute; left: 5px; top: 5px;">
>         <span class="date"></span>
>       </div>
>       <div style="position: absolute; right: 5px; top: 5px;">
>         <span class="pageNumber"></span>/<span class="totalPages"></span>
>       </div>
>     </div>
>   `,
>   // this is needed to prevent content from being placed over the footer
>   margin: { bottom: '70px' },
> });
> ```

By the way, in addition to that, make sure to remove the `hidden` classes that are by default hiding the entire section.
