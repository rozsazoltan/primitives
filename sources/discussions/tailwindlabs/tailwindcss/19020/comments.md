# GitHub Discussion 19020 — Comments and Replies

- Repository: tailwindlabs/tailwindcss
- Discussion URL: https://github.com/tailwindlabs/tailwindcss/discussions/19020
- Saved at (UTC): 2026-12-23T13:47:38Z

## Comment 1

- Author: compeso-mgruenwald
- Created (UTC): 2025-11-25T10:16:59Z
- URL: https://github.com/tailwindlabs/tailwindcss/discussions/19020#discussioncomment-15073070
- isAnswer: false

Why does this say the `--radius-*` is not recommended and then mentions another variant called `--rounded-*`? I cannot find the latter one anywhere. Both the [official docs](https://tailwindcss.com/docs/border-radius#customizing-your-theme) and the uploaded Gist only reference the former, and additionally the `--rounded-*` variant does not work; I have tested that first.

### Reply 1.1

- Author: rozsazoltan
- Created (UTC): 2025-11-25T19:03:34Z
- URL: https://github.com/tailwindlabs/tailwindcss/discussions/19020#discussioncomment-15078744

I had to document a huge number of mappings manually (currently 24K chars) here, and so far I haven't received any feedback. Thanks for pointing it out. You're right, I'll fix it.

### Reply 1.2

- Author: compeso-mgruenwald
- Created (UTC): 2025-11-26T09:32:03Z
- URL: https://github.com/tailwindlabs/tailwindcss/discussions/19020#discussioncomment-15084402

I'm sorry. I realize that my comment was phrased a bit harsh maybe. You're right, you've done a lot of work here, and did us a real service. So, thanks so much for that!

If I notice anything else, I will let you know.

## Comment 2

- Author: yuzhakovvv
- Created (UTC): 2025-12-01T16:53:49Z
- URL: https://github.com/tailwindlabs/tailwindcss/discussions/19020#discussioncomment-15126509
- isAnswer: false

I think the following discussion should add more context on why it works and what's the workaround if Tailwind 4 drops support of these namespaces.

https://github.com/tailwindlabs/tailwindcss/discussions/16105
