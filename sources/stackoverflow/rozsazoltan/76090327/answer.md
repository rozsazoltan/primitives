# Stack Overflow Question 76090327 — Answers

- Question ID: 76090327
- Question title: How to store a span value that doesn't have id or name into database?
- Question URL: https://stackoverflow.com/questions/76090327/how-to-store-a-span-value-that-doesnt-have-id-or-name-into-database
- Question author: Juman Albwardi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76090457
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76090327/how-to-store-a-span-value-that-doesnt-have-id-or-name-into-database/76090457#76090457
- Question author: Juman Albwardi

### Answer Markdown

I don't really understand what the goal would be. I couldn't find the URL in your code where you want to send the data. (Maybe `calorie_calculator.php`?)

If you send data using a "form" and not with the help of JavaScript, you can only use input fields. However, **you can use a "hidden" field** to transmit things like CSRF tokens or other IDs.
<br>More information: [\<input type="hidden">](https://www.w3schools.com/tags/att_input_type_hidden.asp)

I prefer using sending processes declared in JavaScript.

If you want to pass a larger dataset beyond the input fields in the request, it needs to be associated with the request.

**You can also send a request using native JavaScript with the `fetch` method.**
<br>More information: [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

For example:
```js
function sendFormByFetch() {
  // YOUR CALCULATIONS
  // ... [HERE] ...

  // USING FETCH API, and can use your calculated variables

  // 1.) declare what we want to send
  let data = {
    targetGainWeight: targetGainWeight,
    targetMaintain: targetMaintain,
    targetLoseWeight: targetLoseWeight,
  };

  // 2.) send "data" to url (can set method and headers)
  fetch("/calorie_calculator.php", {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    }, 
    body: JSON.stringify(data)
  })
  // 3.) interpret the received response
  .then(res => {
    console.log("Request complete! response:", res);
  });
}
```

In this case, the button needs to be told to execute this function instead of performing the form event.

```html
<button id="myButton" onclick="sendFormByFetch()">Click Here</button>
```
