# Stack Overflow Question 76395652

- Question ID: 76395652
- Title: Why canvas is not the size that I declared it
- URL: https://stackoverflow.com/questions/76395652/why-canvas-is-not-the-size-that-i-declared-it
- Question author: Chris Costa
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to create a canvas where I have a pie chart but I get larger size than what I want.



As we can see here the canvas is `1000px*1000px` although I have declared it `200px*200px`.

How do I make my pie chart be `200*200`? What do I need to change?

```
<div>
  <canvas id="timeSpentChart" width="200" height="200">
<div>
```

[![enter image description here][1]][1]


As seen in the screenshot the inspect show me different code than what I actually wrote, why is that happening?

This is the code for the pie chart:

```
<script>
    // Retrieve the data for the time spent and money spent in each section
    var timeSpentData = <?php echo json_encode($sections_array); ?>;

    // Get the canvas elements
    var timeSpentCanvas = document.getElementById("timeSpentChart");

    // Create the time spent pie chart
    var timeSpentChart = new Chart(timeSpentCanvas, {
        type: 'pie',
        data: {
            labels: timeSpentData.map(section => section.section_id),
            datasets: [{
                data: timeSpentData.map(section => section.time_spent),
                backgroundColor: ['red', 'blue', 'green', 'yellow', 'orange'], // Add more colors if needed
            }]
        },
        options: {
            title: {
                display: true,
                text: 'Time Spent in Each Section'
            }
        }
    });
</script>
```

Anyone know how do i fix this?


  [1]: https://i.sstatic.net/OCNYS.png
