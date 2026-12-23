# Stack Overflow Question 76609681

- Question ID: 76609681
- Title: How to change font size of axis titles in Apex charts?
- URL: https://stackoverflow.com/questions/76609681/how-to-change-font-size-of-axis-titles-in-apex-charts
- Question author: Hemanth
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have tried changing axis title font size using below code but it does not change font size.

```js
const options = {
  // ...
  yaxis: {
    labels: {
      formatter: function (value) {
        return "$" + value;
      }
    },
    title: {
      text: 'Estimated Value',
      style:{
        fontSize: '28px'
      } 
    }
  }
}
```

Is there any other method to change the font size for axis titles in ApexCharts?
