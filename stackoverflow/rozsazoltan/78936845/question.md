# Stack Overflow Question 78936845

- Question ID: 78936845
- Title: In ECHARTS how to start with a hidden serie and then make it visible with custom legend
- URL: https://stackoverflow.com/questions/78936845/in-echarts-how-to-start-with-a-hidden-serie-and-then-make-it-visible-with-custom
- Question author: user20417316
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

**How start with a hidden serie on graph and then display it** with a custom legend button like

```
<div>
  <input type="button" value="hide show NAME_OF_THE_SERIE" id="buttonid">
</div>

<script>
button = document.body.querySelector('#buttonid');
button.addEventListener('click', (e) => {	
	myChart.dispatchAction({
	  type: "legendToggleSelect",
	  name: "NAME_OF_THE_SERIE"
	});
	console.log(myChart.getOption().series);
});
</script>
```

Here the [link][1] of the codepen.io where I took this 

Now, like you see in console (if you implement this method) the object with the serie name "NAME_OF_THE_SERIE" returned with `chart.getOption().series` it's exactly the same when the serie is hidden and when it's showed on graph.

So also **how to know if a serie it's hidden**?


  [1]: https://codepen.io/abhaypadamani/pen/VwRJJvR
