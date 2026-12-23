# Stack Overflow Question 78992932 — Answers

- Question ID: 78992932
- Question title: React sticky header flickers on scroll - IntersectionObserver and CSS issues
- Question URL: https://stackoverflow.com/questions/78992932/react-sticky-header-flickers-on-scroll-intersectionobserver-and-css-issues
- Question author: shiro
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78993492
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78992932/react-sticky-header-flickers-on-scroll-intersectionobserver-and-css-issues/78993492#78993492
- Question author: shiro

### Answer Markdown

### Solution (with your code)

```js
// set true, set false, set true... loop
const shouldStick = entry.intersectionRatio < 0.95; 
```

In your code, you depend on the value of `entry.intersectionRatio` to determine whether the sticky state should be `true` or `false`. This condition should not be less than `0.95` but should be exactly equal to `1`.

```
const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry.intersectionRatio < 0.95) {
      console.log('Element is less than 95% visible');
    } else {
      console.log('Element is at least 95% visible');
    }
  },
);

// entry.intersectionRatio maybe will 0.5 --> set sticky state to true
// now by sticky style, entry.intersectionRatio will be 1.0 --> 1.0 < 0.95 === false --> set sticky state to false
// ... loop
```

When you set the sticky state, the value of `entry.intersectionRatio` will be `1`, which is greater than `0.95`, and that's why you get an infinite loop.

```js
// set true (end)
const shouldStick = entry.intersectionRatio === 1;

// or: Although I don't see much point in this
const shouldStick = entry.intersectionRatio > 0.95;
```

### Alternative solution (just use CSS `position: sticky;`)

Although you are currently using it, the sticky position works as you expect even without your JS code. When the element reaches the specified distance from the top in pixels, it becomes fixed there as you continue scrolling. Since you set `top: 0`, the element will stay fixed when it reaches the 0 pixel position of its parent element.

```js
const stickyResultsHeader = {
  // design
  padding: "1.5rem 0",
  backgroundColor: "gray",
  display: "flex",
  borderBottom: "1px solid #e1e1e1e1",
  // for sticky state
  position: shouldSticky ? "sticky" : "block", // only drawback in the function is that the switch does not toggle back automatically to sticky
  top: "0",
  zIndex: 10,
};
```

```html
<div style={stickyResultsHeader}>
  <div style={leftSectionStyle}>
    <h4>Tests</h4>
    <Button kind="ghost" size="md">
      <span>Reset</span> <!-- onClick set shouldSticky to false -->
    </Button>
  </div>
</div>
```
