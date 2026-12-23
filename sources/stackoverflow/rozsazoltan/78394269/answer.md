# Stack Overflow Question 78394269 — Answers

- Question ID: 78394269
- Question title: Getting First Letters of First Name and Last Name in JS
- Question URL: https://stackoverflow.com/questions/78394269/getting-first-letters-of-first-name-and-last-name-in-js
- Question author: Joseph
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78394278
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78394269/getting-first-letters-of-first-name-and-last-name-in-js/78394278#78394278
- Question author: Joseph

### Answer Markdown

In my solution, I completely split the name along the conjunctions and keep only the beginning. Subsequently, at every word consisting of multiple capital letters, I also separate them. From these names, I concatenate the first and last capital letters and return the result.

### Solution # 1

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    function getUserInitials(name) {
      // Clean up the name: remove titles, conjunctions, and punctuation
      // Carlos James Thomas of Russia ---> Carlos James Thomas
      name = name.replace(/(?:\b(?:of|the|and|in|on|at|for|with)\b|[,\.]).*$/gi, '');
      
      // Remove all-uppercase words (e.g., III)
      // Juan Carlos Tenaz Lopez III, Mexico ---> Juan Carlos Tenaz Lopez
      name = name.replace(/\b[A-Z]+\b.*$/g, '');
      
      // Remove whitespaces
      name = name.trim();
      
      // Get names
      const words = name.split(' ');

      // Get first char from First and Last name
      let result = '';
      result += words[0].charAt(0).toUpperCase();
      if (words.length > 1) result += words[words.length - 1].charAt(0).toUpperCase();

      return result;
    }

    // Test cases
    const names = [
      "Joshua Jones of USA",
      "William Sanders",
      "Grey Charles",
      "Carlos James Thomas of Russia",
      "Peter John Parker",
      "Juan Carlos Tenaz Lopez III of Spain",
    ];

    for (const name of names) {
      console.log(getUserInitials(name));
    }

<!-- end snippet -->

### Solution # 2

Instead of filtering out entirely capitalized words, let's filter out only Roman numerals.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    function getUserInitials(name) {
      // Clean up the name: remove titles, conjunctions, and punctuation
      // Juan Carlos Tenaz Lopez III of Spain ---> Juan Carlos Tenaz Lopez III
      name = name.replace(/(?:\b(?:of|the|and|in|on|at|for|with)\b).*$/gi, '');

      // Remove Jr. / Sr.
      name = name.replace(/\b(?:Jr|Sr)\.?\b/g, '').replace(/\s*\./g, '');
      
      // Remove Roman numerals
      // Juan Carlos Tenaz Lopez III ---> Juan Carlos Tenaz Lopez
      // Juan Carlos Tenaz Lopez III Another Name ---> Juan Carlos Tenaz Lopez  Another Name
      name = name.replace(/\b(?:M{0,4}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3}))\b/g, '');
      
      // Just tip: After removing the Roman numerals, double spaces were left in place, so from there, we can trim the string if desired
      // Juan Carlos Tenaz Lopez  Another Name ---> Juan Carlos Tenaz Lopez
      name = name.replace(/\s{2}.*$/g, '');
      
      // Remove whitespaces
      name = name.trim();
      
      // Get names
      const words = name.split(' ');

      // Get first char from First and Last name
      let result = '';
      result += words[0].charAt(0).toUpperCase();
      if (words.length > 1) result += words[words.length - 1].charAt(0).toUpperCase();

      return result;
    }

    // Test cases
    const names = [
      "Joshua Jones of USA",
      "William Sanders",
      "Grey Charles",
      "Carlos James Thomas of Russia",
      "Peter John Parker",
      "PETER JOHN PARKER",
      "Jr. Peter Parker",
      "Jr Peter Parker",
      "Sr. Peter Parer",
      "Sr Peter Parker",
      "Juan Carlos Tenaz LOPEZ I",
      "Juan Carlos Tenaz LOPEZ MMM EXAMPLE",
      "Juan Carlos Tenaz LOPEZ I of Spain",
      "Juan Carlos Tenaz LOPEZ II of Spain",
      "Juan Carlos Tenaz LOPEZ III of Spain",
      "Juan Carlos Tenaz LOPEZ IV of Spain",
      "Juan Carlos Tenaz LOPEZ V of Spain",
      "Juan Carlos Tenaz LOPEZ VI of Spain",
      "Juan Carlos Tenaz LOPEZ IX of Spain",
      "Juan Carlos Tenaz LOPEZ X of Spain",
      "Juan Carlos Tenaz LOPEZ XVI of Spain",
      "Juan Carlos Tenaz LOPEZ XXX of Spain",
      "Juan Carlos Tenaz LOPEZ XL of Spain",
      "Juan Carlos Tenaz LOPEZ CLX of Spain",
      "Juan Carlos Tenaz LOPEZ CD of Spain",
      "Juan Carlos Tenaz LOPEZ CM of Spain",
      "Juan Carlos Tenaz LOPEZ MMMCDXVIII of Spain",
    ];

    for (const name of names) {
      console.log(getUserInitials(name));
    }

<!-- end snippet -->
