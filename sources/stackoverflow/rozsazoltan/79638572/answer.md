# Stack Overflow Question 79638572 — Answers

- Question ID: 79638572
- Question title: Tailwind CSS visited variant not applied on external links
- Question URL: https://stackoverflow.com/questions/79638572/tailwind-css-visited-variant-not-applied-on-external-links
- Question author: Walter81
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79638610
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79638572/tailwind-css-visited-variant-not-applied-on-external-links/79638610#79638610
- Question author: Walter81

### Answer Markdown

> Originally, the [CSS `:visited`](https://developer.mozilla.org/en-US/docs/Web/CSS/:visited) selector was a privacy and security risk. With a little bit of JavaScript, websites could uncover a user's browsing history and figure out what sites the user had visited. This was done using methods like [`window.getComputedStyle`](https://developer.mozilla.org/en-US/docs/Web/API/Window/getComputedStyle) and other techniques. This process was quick, enabling websites to not only determine where the user had been on the web, but also to guess a lot of information about the user's identity.
> 
> To mitigate this privacy concern, browsers limit the amount of information that can be obtained from visited links.

* [Privacy and the `:visited` selector](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors/Privacy_and_the_visited_selector) - MDN Docs
* [Preventing attacks on a user's history through CSS `:visited` selectors (2010)](https://dbaron.org/mozilla/visited-privacy)

I just wanted to draw attention to the importance of protecting personal space. My answer doesn't actually contain the real solution to the question. Browsers now - and even more so in the future - will continue to do more to ensure that websites have access to as little personal information as possible. See [Walter81's own answer](https://stackoverflow.com/a/79638658/15167500) for more information.

* [Making `:visited` more private](https://developer.chrome.com/blog/visited-links) - Chrome Blog (same as [docs](https://github.com/explainers-by-googlers/Partitioning-visited-links-history))
* [Chrome doesn't show visited links' color any more](https://support.google.com/chrome/thread/331073725/chrome-doesn-t-show-visited-links-color-any-more-local-file-vlink-ff00ff?hl=en) - Chrome Help

Expected developments in the future:

* [Chromium #40064793 - Partition `:visited` links history](https://issues.chromium.org/issues/40064793) - Chromium Issues
   * [Feature: Partitioning `:visited` links history](https://chromestatus.com/feature/5101991698628608) - Chrome
   * [Docs: `explainers-by-googlers/Partitioning-visited-links-history`](https://github.com/explainers-by-googlers/Partitioning-visited-links-history) - GitHub
* [`mozilla/standards-positions` issue #1040 - Partitioned `:visited` links history](https://github.com/mozilla/standards-positions/issues/1040) - Firefox
* [`WebKit/standards-positions` issue #363 - Partitioning `:visited` links history](https://github.com/WebKit/standards-positions/issues/363) - Safari

The motivation behind the development is the deeper understanding and complete resolution of the data leakage issue I originally mentioned. Although many restrictions have already been introduced in response to data leakage, the best solution in the future may be full separation or the ability to disable it entirely - which is already actively being tested.

> Motivation: Since 2010, the number of side-channel attacks to leak the user’s browsing history from :visited links styling has grown, including user interaction attacks, timing attacks, pixel color attacks, and process-level attacks. **While these attack vectors are slowed down by the 2010 mitigations, they are not eliminated**; browsers are still actively leaking user browsing history today. [[...]](https://chromestatus.com/feature/5101991698628608)
