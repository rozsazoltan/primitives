# Stack Overflow Question 76539750

- Question ID: 76539750
- Title: Custom HTML elements in intro.js
- URL: https://stackoverflow.com/questions/76539750/custom-html-elements-in-intro-js
- Question author: Ravindu Yasith
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Can I add checkboxes or custom HTML elements directly within the intro messages?

There are no any features in the documentation about adding custom HTML elements in intro messages.

```js
const handleIntroMessage = () => {
  console.log("!")
  intro.setOptions({
    steps: [
      {
        element: '#lastname',
        intro: 'Last Name of the defendant here.',
        title: 'Last Name'
      },
      {
        element: '#firstname',
        intro: 'First Name of the defendant here.',
        title: 'First Name'
      }
    ]
  });
  intro.setOption("dontShowAgain", true);
  intro.start();
}
```
