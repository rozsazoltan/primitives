# Stack Overflow Question 77383193 — Answers

- Question ID: 77383193
- Question title: Anychart displaying only last edge
- Question URL: https://stackoverflow.com/questions/77383193/anychart-displaying-only-last-edge
- Question author: Mayank Rangari
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77383222
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77383193/anychart-displaying-only-last-edge/77383222#77383222
- Question author: Mayank Rangari

### Answer Markdown

### Solution # 1

Set a unique identifier for each edge. In your example, all of them have an empty string as the identifier, so only the last one will take effect. This is why only one is displayed, as you used only one identifier.

##### Wrong
```
edges: [
  { id: '', from: 'admin@myorg.com', to: 'secondadmin@myorg.com' },
  { id: '', from: 'admin1@myorg.com', to: 'admin@myorg.com'},
  { id: '', from: 'admin1@myorg.com', to: 'admin10@myorg.com' },
  { id: '', from: 'admin1@myorg.com', to: 'vishal1@myorg.com' }
]
```

##### Successfully
```
edges: [
  { id: 'edge1', from: 'admin@myorg.com', to: 'secondadmin@myorg.com' },
  { id: 'edge2', from: 'admin1@myorg.com', to: 'admin@myorg.com'},
  { id: 'edge3', from: 'admin1@myorg.com', to: 'admin10@myorg.com' },
  { id: 'edge4', from: 'admin1@myorg.com', to: 'vishal1@myorg.com' }
]
```

### Solution # 2

By the way, specifying an ID is not required. If you don't provide one, AnyChart automatically assigns different IDs to all edges by default.

##### Successfully
```
edges: [
  { from: 'admin@myorg.com', to: 'secondadmin@myorg.com' },
  { from: 'admin1@myorg.com', to: 'admin@myorg.com'},
  { from: 'admin1@myorg.com', to: 'admin10@myorg.com' },
  { from: 'admin1@myorg.com', to: 'vishal1@myorg.com' }
]
```

### Example

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    anychart.onDocumentReady(function () {
      const data = {
        nodes: [
          { id: "admin@myorg.com", x: 100, y: 100 },
          { id: "secondadmin@myorg.com", x: 100, y: 200 },
          { id: "admin1@myorg.com", x: 200, y: 100 },
          { id: "admin10@myorg.com", x: 200, y: 200 },
          { id: "vishal1@myorg.com", x: 300, y: 100 }
        ],
        edges: [
          { from: 'admin@myorg.com', to: 'secondadmin@myorg.com' },
          { from: 'admin1@myorg.com', to: 'admin@myorg.com' },
          { from: 'admin1@myorg.com', to: 'admin10@myorg.com' },
          { from: 'admin1@myorg.com', to: 'vishal1@myorg.com' }
        ]
      };

      const chart = anychart.graph(data);
      chart.layout().type("fixed");
      chart.title("Network Graph: Basic Sample");
      chart.container("container");
      chart.draw();
    });

<!-- language: lang-html -->

    <!-- Anychart Base -->
    <script src="https://cdn.anychart.com/releases/8.11.1/js/anychart-base.min.js"></script>
    <!-- Anychart: extension for Graph --> 
    <script src="https://cdn.anychart.com/releases/8.11.1/js/anychart-graph.min.js"></script>

    <!-- Container for example -->
    <div id="container" style="width: 100%; height: 200px;"></div>

<!-- end snippet -->
