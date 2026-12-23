# Stack Overflow Question 76500997 — Answers

- Question ID: 76500997
- Question title: document.location.href followed by document.getElementById does not work
- Question URL: https://stackoverflow.com/questions/76500997/document-location-href-followed-by-document-getelementbyid-does-not-work
- Question author: akvn
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76501185
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76500997/document-location-href-followed-by-document-getelementbyid-does-not-work/76501185#76501185
- Question author: akvn

### Answer Markdown

You can do two things.

First, you request the data from the current page, then you invoke the new page and pass it the data. This is what you would have done with your code, but incorrectly. I think this is cumbersome and unnecessary. **(bad)**

Second, you open the new page, pass the user ID to it if necessary - although I think it can be queried - and that's all we need to do on the current page because we redirected the user to a new file. On the new page, you then download the user data. **(better)** 

(I would choose this approach for another reason as well. Just imagine if you want to redirect the user to the accountPage.html from another file. Then, would you have to encode the data retrieval again there? That would be code duplication and quite a cumbersome task. Instead, you should encode everything that belongs to it directly into the `accountPage.html`. If downloading the account data is necessary for the proper display of the page, then you should perform that data retrieval within the `accountPage.html`.)

#### home.html

```html
<button onclick="navigateToAccount(123)">Go to My Account</button>
```

```js
/**
 ** Will run when loaded home.html and click to button
 */
function navigateToAccount(accId) {
  window.location.href = `../accountPage.html?accId=${accId}` // redirect to new html file and here end current request
}
```

#### accountPage.html

```html
<div id="accName">Loading...</div>
```

```js
/**
 ** Will run when loaded accountPage.html
 */

// Get Params from URL (http://example.com/accountPage.html?accId=123)
// - after it can call params.accId what is return 123
const params = new Proxy(new URLSearchParams(window.location.search), {
  get: (searchParams, prop) => searchParams.get(prop),
})

let accountDetails = null

async function getAccountDetails(accId) {
  const response = await fetch(`http://example.com/api/getAccountDetails/${accId}`) // wait API response 
  accountDetails = await response.json() // save API answer

  // call print method
  printAccountDetails()
}

// print texts to divs
function printAccountDetails() {
  document.getElementById('accName').innerText = accountDetails?.accName ?? 'unknown'
}

// Call get method after DOM loaded fully
window.addEventListener("DOMContentLoaded", (event) => {
  getAccountDetails(params.accId)
})
```

### More information

[Jumping to a new HTML page with JavaScript](https://stackoverflow.com/questions/442384/jumping-to-a-new-html-page-with-javascript) - StackOverflow Answer<br>
[How can I get query string values in JavaScript](https://stackoverflow.com/questions/901115/how-can-i-get-query-string-values-in-javascript?noredirect=1&lq=1) - StackOverflow Answer<br>
[Using the Fetch API in JavaScript](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) - MDN Docs

[`await` - Wait process end](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await) - MDN Docs<br>
[`async function` - What need to `await` using](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) - MDN Docs

[`DOMContentLoaded` event](https://developer.mozilla.org/en-US/docs/Web/API/Window/DOMContentLoaded_event) - MDN Docs
