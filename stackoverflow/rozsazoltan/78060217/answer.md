# Stack Overflow Question 78060217 — Answers

- Question ID: 78060217
- Question title: Change font size of tooltip text in amcharts
- Question URL: https://stackoverflow.com/questions/78060217/change-font-size-of-tooltip-text-in-amcharts
- Question author: Varun Savaliya
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78345738
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78060217/change-font-size-of-tooltip-text-in-amcharts/78345738#78345738
- Question author: Varun Savaliya

### Answer Markdown

As @Liap mentioned, you can insert formatting into the tooltip text using square brackets. Here's a working example.

```
labelText: "[fontSize: 32px]{categoryX}[/]\n{name}: {valueY}"
```

- [Text Styling (style codes)](https://www.amcharts.com/docs/v5/concepts/formatters/text-styling/#Available_style_codes) - amCharts v5 Docs

The documentation covers all available formatting options and their possible combinations as well.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    /* Configuring Root */
    const root = am5.Root.new("chart");
    root.setThemes([
      am5themes_Animated.new(root)
    ]);

    /* Create Chart */
    const chart = root.container.children.push(am5xy.XYChart.new(root, {
      panX: false,
      panY: false,
      wheelX: "panX",
      wheelY: "zoomX",
      layout: root.verticalLayout
    }));

    /* Data */
    const data = [
      { country: "USA", visits: 3025 },
      { country: "China", visits: 1882 },
      { country: "Japan", visits: 1809 },
      { country: "Germany", visits: 1322 },
      { country: "UK", visits: 1122 },
      { country: "France", visits: 1114 },
      { country: "India", visits: 984 },
      { country: "Spain", visits: 711 },
      { country: "Netherlands", visits: 665 },
      { country: "Russia", visits: 580 },
      { country: "South Korea", visits: 443 },
      { country: "Canada", visits: 441 }
    ];

    /* Create Axes */
    const xAxis = chart.xAxes.push(am5xy.CategoryAxis.new(root, {
      categoryField: "country",
      renderer: am5xy.AxisRendererX.new(root, {
        cellStartLocation: 0.1,
        cellEndLocation: 0.9
      }),
      tooltip: am5.Tooltip.new(root, {})
    }));
    xAxis.data.setAll(data);

    const yAxis = chart.yAxes.push(am5xy.ValueAxis.new(root, {
      renderer: am5xy.AxisRendererY.new(root, {})
    }));

    /* Tooltip */
    const tooltip = am5.Tooltip.new(root, {
      getFillFromSprite: false,
      getStrokeFromSprite: true,
      autoTextColor: false,
      getLabelFillFromSprite: true,
      labelText: "[fontSize: 32px]{categoryX}[/]\n{name}: {valueY}" /* HERE */
    });

    tooltip.get("background").setAll({
      fill: am5.color(0xffffff),
      fillOpacity: 0.8
    });

    /* Add Series */
    const series = chart.series.push(am5xy.ColumnSeries.new(root, {
      name: "Visits",
      xAxis: xAxis,
      yAxis: yAxis,
      valueYField: "visits",
      categoryXField: "country",
      tooltip: tooltip
    }));

    series.columns.template.setAll({
      tooltipText: "{name}, {categoryX}: {valueY}",
      width: am5.percent(90),
      tooltipY: 0
    });

    series.data.setAll(data);
    series.appear();

    /* Make Chart */
    chart.appear(1000, 100)

<!-- language: lang-css -->

    #chart {
      width: 400px;
      height: 170px;
    }

<!-- language: lang-html -->

    <script src="https://cdn.amcharts.com/lib/5/index.js"></script>
    <script src="https://cdn.amcharts.com/lib/5/xy.js"></script>
    <script src="https://cdn.amcharts.com/lib/5/themes/Animated.js"></script>

    <div id="chart"></div>

<!-- end snippet -->
