# Stack Overflow Question 72508525

- Question ID: 72508525
- Title: Target single breakpoint only
- URL: https://stackoverflow.com/questions/72508525/target-single-breakpoint-only
- Question author: Noitidart
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a container with multiple divs. On mobile only I want all cards to have red text. On `sm` breakpoint only I want all `even` cards to have blue text.

My current code is this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="text-red-500 sm:text-blue-500">Hello World</div>

<!-- end snippet -->

The problem is, while in `sm` breakpoint, it still sees the previous red. This is good for most of the time, but in this specific case I need to make it as if it wasn't there. I can fight it with `sm:text-black` but this will get hairy as if I want to custom `md` breakpoint only too, then I have to fight the `sm`, and etc to `lg` and `xl`.

The current code I have produces this at mobile:

[![enter image description here][1]][1]

And produces this at `sm` breakpoint:

[![enter image description here][2]][2]

The problem is, when enter `sm` breakpoint, it leaves everything that was previously red, as red. I want those to return to default.

I was hoping on `sm`, all the non-even will be default color like this:

[![enter image description here][3]][3]


  [1]: https://i.sstatic.net/NXRw3.png
  [2]: https://i.sstatic.net/VsD5e.png
  [3]: https://i.sstatic.net/9UmxZ.png
