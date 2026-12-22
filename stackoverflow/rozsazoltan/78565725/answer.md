# Stack Overflow Question 78565725 — Answers

- Question ID: 78565725
- Question title: Use wildcards to trace an a.href in the querySelectorAll NodeList
- Question URL: https://stackoverflow.com/questions/78565725/use-wildcards-to-trace-an-a-href-in-the-queryselectorall-nodelist
- Question author: Mediamash
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78565845
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78565725/use-wildcards-to-trace-an-a-href-in-the-queryselectorall-nodelist/78565845#78565845
- Question author: Mediamash

### Answer Markdown

[@YuvarajM's example](https://stackoverflow.com/a/78565776/15167500) selects the given link even if it contains only part of url (example: `anothersite.com?link=www.example.com`). Additionally, it will not select it if it is written with the `http://` protocol instead of `https://`, or if the `www.` part is not included.

Although this solution is correct, you may want to set stricter rules, which, however, is not possible using [`querySelector`](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector).

### Solution

Using [regex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions) allows for even more unique and stringent rules to be specified.

With my example, it will select all your hyperlinks regardless of the protocol and www., which are:
- `example.com` (without protocol and www.)
- `www.example.com` (without protocol)
- `http://example.com` (without www.)
- `http://www.example.com`
- `https://example.com` (without www., with a different protocol)
- `https://www.example.com`

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // Select <a> elements with hrefs containing the pattern
    function selectExampleComLinks() {
      const links = document.querySelectorAll('a');
      const pattern = /^(https?:)?\/\/(www\.)?example\.com/; // pattern that the URL must match
      return Array.from(links).filter(link => pattern.test(link.href)); // from the <a> array, we filter out those where the result of pattern.test() will be true 
    }

    // Test
    const matchingLinks = selectExampleComLinks();
    console.log(matchingLinks);

<!-- language: lang-css -->

    a {
      display: block;
    }

<!-- language: lang-html -->

    <!-- Successfully cases -->
    <a href="//example.com">example.com (without protocoll, without www)</a>
    <a href="//www.example.com">www.example.com (without protocoll)</a>
    <a href="http://example.com">example.com (HTTP, without www)</a>
    <a href="http://www.example.com">www.example.com (HTTP)</a>
    <a href="https://example.com">example.com (HTTPS, without www)</a>
    <a href="https://www.example.com">www.example.com (HTTPS)</a>
    <a href="https://www.example.com/slug">www.example.com/slug (with slug)</a>
    <a href="https://www.example.com/slug/">www.example.com/slug/ (end of /)</a>
    <a href="https://www.example.com?example=query">www.example.com?example=query (with query)</a>

    <!-- Test cases -->
    <a href="//nonexample.com">nonexample.com</a>
    <a href="//www.nonexample.com">www.nonexample.com</a>
    <a href="http://nonexample.com">http://nonexample.com</a>
    <a href="http://www.nonexample.com">http://www.nonexample.com</a>
    <a href="https://nonexample.com">https://nonexample.com</a>
    <a href="https://www.nonexample.com">https://www.nonexample.com</a>
    <a href="//nonexample.com?link=http://www.example.com">nonexample.com (example.com just a part of this url)</a>
    <a href="//subdomain.example.com'">subdomain.example.com (this just a subdomain of example.com)</a>

<!-- end snippet -->

### More information

- [Document: `querySelectorAll()` method](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll) - MDN Docs
- [Regular expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions) - MDN Docs
- [`Array.from()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from) - MDN Docs
- [`Array.prototype.filter()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) - MDN Docs
