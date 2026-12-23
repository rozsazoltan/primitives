# Stack Overflow Question 76938047 — Answers

- Question ID: 76938047
- Question title: Add a click event to multiple IDs
- Question URL: https://stackoverflow.com/questions/76938047/add-a-click-event-to-multiple-ids
- Question author: Nithinat S.
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76938148
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76938047/add-a-click-event-to-multiple-ids/76938148#76938148
- Question author: Nithinat S.

### Answer Markdown

#### Solution

Retrieve all elements of this class type where, by iterating through each one with a loop, you can apply the onclick operation to each.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const siteElements = document.querySelectorAll('svg > .site');

    // Add click event listener to all '.site' elements
    siteElements.forEach((element) => {
      element.addEventListener('click', function (event) {
        // Show content for this element
        document.getElementById(`content_${this.getAttribute('data-name')}`).style.display = 'block';
        
        // Hide all content except the current one
        siteElements.forEach(site => {
          if (site !== this) {
            document.getElementById(`content_${site.getAttribute('data-name')}`).style.display = 'none';
          }
        });
      }, false);
    })

    // Add click event listener to the document (detect clicks outside)
    document.addEventListener('click', function clickOutside(event) {
      // If the clicked element is not a '.site' element
      const clickedOnSite = Array.from(siteElements).some(site => site.contains(event.target));
      if (!clickedOnSite) {
        // Hide all content
        document.querySelectorAll('.svgcontent').forEach(content => {
          content.style.display = 'none';
        });
      }
    });

<!-- language: lang-css -->

    .svgcontent {
      display: none;
    }

<!-- language: lang-html -->

    <!-- 1. -->
    <div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080">
        <polygon id="_1002027" data-name="1002027" class="site" points="1708.49 1009.6 1719.01 1018.1 1752.71 1014.51 1761.21 1003.99 1757.63 970.29 1747.1 961.79 1713.41 965.37 1704.9 975.9 1708.49 1009.6" />
      </svg>
      <div id="content_1002027" class="svgcontent">Text Here</div>
    </div>
    <!-- 2. -->
    <div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080">
        <polygon id="_1002028" data-name="1002028" class="site" points="1708.49 1009.6 1719.01 1018.1 1752.71 1014.51 1761.21 1003.99 1757.63 970.29 1747.1 961.79 1713.41 965.37 1704.9 975.9 1708.49 1009.6" />
      </svg>
      <div id="content_1002028" class="svgcontent">Text Here</div>
    </div>
    <!-- ... -->

<!-- end snippet -->

#### More information

- [`documnet.querySelector()` method](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector) - MDN Docs
- [`documnet.querySelectorAll()` method](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll) - MDN Docs
- [`Element.getAttribute()` method](https://developer.mozilla.org/en-US/docs/Web/API/Element/getAttribute) - MDN Docs
- [How can add an event to elements in an array?](https://stackoverflow.com/a/50643404/15167500) - StackOverflow answer
