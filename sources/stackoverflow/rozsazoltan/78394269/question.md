# Stack Overflow Question 78394269

- Question ID: 78394269
- Title: Getting First Letters of First Name and Last Name in JS
- URL: https://stackoverflow.com/questions/78394269/getting-first-letters-of-first-name-and-last-name-in-js
- Question author: Joseph
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I wanted to retrieve the first letters of a person's first name and last name using modern JavaScript syntax. Currently, I'm able to retrieve the first letter of the first name and the first letter of the last name correctly.

My problem is that if there is more than one first name, I can't retrieve it correctly.

**Code**

    

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const names = ["Joshua Jones of USA", "William Sanders", "Grey Charles", "Carlos James Thomas of Russia", "Peter John Parker", "Juan Carlos Tenaz Lopez III of Spain"];

    function getUserInitials(name) {
      return name.split(' ').map(w => w.charAt(0).toUpperCase()).splice(0, 2);
    }

    for (const name of names)
      console.log(getUserInitials(name));

<!-- end snippet -->

**Expected Output**

JJ, WS, GC, CT, PP, JL
