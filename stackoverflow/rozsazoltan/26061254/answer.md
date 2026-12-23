# Stack Overflow Question 26061254 — Answers

- Question ID: 26061254
- Question title: Ignore Parent onClick event when Child element is clicked
- Question URL: https://stackoverflow.com/questions/26061254/ignore-parent-onclick-event-when-child-element-is-clicked
- Question author: Tom Rudge
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77788388
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/26061254/ignore-parent-onclick-event-when-child-element-is-clicked/77788388#77788388
- Question author: Tom Rudge

### Answer Markdown

Use the [`event.stopPropagation()`](https://developer.mozilla.org/en-US/docs/Web/API/Event/stopPropagation) function.

> The [`stopPropagation()`]() method of the [`Event`](https://developer.mozilla.org/en-US/docs/Web/API/Event) interface prevents further propagation of the current event in the capturing and bubbling phases. It does not, however, prevent any default behaviors from occurring; for instance, clicks on links are still processed. If you want to stop those behaviors, see the [`preventDefault()`](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault) method. It also does not prevent propagation to other event-handlers of the current element. If you want to stop those, see [`stopImmediatePropagation()`](https://developer.mozilla.org/en-US/docs/Web/API/Event/stopImmediatePropagation).
>
> by MDN Docs

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const clickToParentElement = (e) => console.log("click to parent")

    const clickToElement = (e) => {
      console.log("click to current")
    }

    const clickToElementWithoutParent = (e) => {
      e.stopPropagation() // disable parent events
      clickToElement(e)
    }

<!-- language: lang-html -->

    <div onclick="clickToParentElement(event)">
      Click Here (Parent)
      
      <div onclick="clickToElement(event)">
        Click Here (Current)
      </div>
      
      <div onclick="clickToElementWithoutParent(event)">
        Click Here (Current) Without Parent Event
      </div>
    </div>

<!-- end snippet -->
