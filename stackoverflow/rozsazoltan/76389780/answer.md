# Stack Overflow Question 76389780 — Answers

- Question ID: 76389780
- Question title: Set initial size and memorize last size of allotments
- Question URL: https://stackoverflow.com/questions/76389780/set-initial-size-and-memorize-last-size-of-allotments
- Question author: SoftTimur
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76400983
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76389780/set-initial-size-and-memorize-last-size-of-allotments/76400983#76400983
- Question author: SoftTimur

### Answer Markdown

My quick idea is that by default, there is no saved value, and the value of `lastExpandedSize` is `null`. Sensing this, we pass one-fifth of the screen height as the saved height. When closing, there will already be a saved value, so the `useState` function will return that value from then on.

```js
// ...

constructor(props) {
  super(props);
  this.state = {
    toExpand: true,
    lastExpandedSize: null // set null to default
  };
  this.containerRef = React.createRef();
  this.myRef = React.createRef();
}

/**
 * Check to has LastExpandedSize
 * @return {bool}
 */
hasLastExpandedSize = () => {
  return this.state.lastExpandedSize !== null;
}

/**
 * Get DefaultExpandedSize
 * @param {number} ratio
 * @param {number} height
 * @return {number[]}
 */
getDefaultExpandedSize = (ratio = 5, height = 0) => {
  if (height < 1) {
    height = this.containerRef.current.clientHeight;
  }

  return [
    height * (ratio - 1) / ratio, 
    height / ratio
  ];
}

handleChangeAllotment = (sizes) => {
  if (sizes.length > 1) {
    if (sizes[1] < 31) {
      this.setState({ toExpand: true });
    }
    else {
      this.setState({
        toExpand: false,
        lastExpandedSize: this.hasLastExpandedSize()
          ? sizes
          : this.getDefaultExpandedSize()
      });
    }
  }
};

// ...
```

```html
<div
  ref={this.containerRef}
  style={{
    minWidth: 200,
    height: "100vh",
    overflowX: "auto",
    width: "auto",
    margin: "0px 0px 0px 0px"
  }}
>
  ...
</div>
```
