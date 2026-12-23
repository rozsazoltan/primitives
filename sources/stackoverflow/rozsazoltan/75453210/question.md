# Stack Overflow Question 75453210

- Question ID: 75453210
- Title: How to use peer pseudo-class to detect existence of peers?
- URL: https://stackoverflow.com/questions/75453210/how-to-use-peer-pseudo-class-to-detect-existence-of-peers
- Question author: wongx
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to create a generic `input` component that rounds it's corners based on what's around it. Normally this works using the `first:` and `last:` pseudo-classes but there is one case where the label is a peer to the input so it should be fully rounded. 

I think what I need to do is identify what the peer element is and then styling according. How can I use the custom `peer` selector to identify if a peer exists in TailwindCSS?

```html
<div class="flex flex-col">
  <label hmtlFor="email" className="peer-[label]">Email</label>
  <input id="email" class="peer-label:only-of-type:rounded-3xl rounded-none bg-green-400" />
</div>
```

* [TailwindCSS Playground](https://play.tailwindcss.com/PzMukUDQuX)

The playground shows what I'm fully trying to do, but for this question, just need to figure out how the custom `peer` syntax is supposed to work.

 
