# Stack Overflow Question 77383193

- Question ID: 77383193
- Title: Anychart displaying only last edge
- URL: https://stackoverflow.com/questions/77383193/anychart-displaying-only-last-edge
- Question author: Mayank Rangari
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using anychart with the below data but for me only the last edge is getting visible everytime. I dont get what is the issue.

All the edges should be visible

```
anychart.onDocumentReady(function ()
{
  // create data
  const data = {
    nodes: [
        { id: "admin@myorg.com", x: 100, y: 100 },
        { id: "secondadmin@myorg.com", x: 100, y: 200 },
        { id: "admin1@myorg.com", x: 200, y: 100 },
        { id: "admin10@myorg.com", x: 200, y: 200 },
        { id: "vishal1@myorg.com", x: 300, y: 100 }
    ],
    edges: [
        { id: '', from: 'admin@myorg.com', to: 'secondadmin@myorg.com' },
        { id: '', from: 'admin1@myorg.com', to: 'admin@myorg.com'},
        { id: '', from: 'admin1@myorg.com', to: 'admin10@myorg.com' },
        { id: '', from: 'admin1@myorg.com', to: 'vishal1@myorg.com' }
    ]
  };

  // create a chart and set the data
  const chart = anychart.graph(data);
  
  // set chart layout
  chart.layout().type("fixed");

  // set chart title
  chart.title("Network Graph: Basic Sample");

  // set container id
  chart.container("container");

  // draw chart
  chart.draw();
});
```

All the edges should be visibible
