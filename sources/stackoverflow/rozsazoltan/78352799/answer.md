# Stack Overflow Question 78352799 — Answers

- Question ID: 78352799
- Question title: Sunburst in Mermaid/multi-level pie chart
- Question URL: https://stackoverflow.com/questions/78352799/sunburst-in-mermaid-multi-level-pie-chart
- Question author: Eric Fail
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78435914
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78352799/sunburst-in-mermaid-multi-level-pie-chart/78435914#78435914
- Question author: Eric Fail

### Answer Markdown

I know the question is not related to ECharts, but it can be implemented with it as well.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    /**
     ** Initialize
     */
    const chartDom = document.getElementById('chart');
    const chart = echarts.init(chartDom);

    /**
     ** Data
     */
    const generateData = (year) => {
      const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
      const daysInMonth = [31, isLeapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

      const data = [{
        name: 'Year',
        children: []
      }];

      let weekCount = 1; // Initialize week counter

      Array.from({ length: 4 }, (_, q) => {
        const quarterObj = { name: `Q${q + 1}`, children: [] };
        data[0].children.push(quarterObj);

        Array.from({ length: 3 }, (_, m) => {
          const monthIndex = m + q * 3; // Calculate month index
          const monthObj = { name: monthNames[monthIndex], children: [] };
          quarterObj.children.push(monthObj);

          let dayCount = 1; // Initialize day counter

          Array.from({ length: Math.ceil(daysInMonth[monthIndex] / 7) }, (_, w) => {
            const weekObj = { name: `Week ${weekCount}`, children: [] };
            monthObj.children.push(weekObj);

            const startDay = (w * 7 + 1 < dayCount) ? dayCount : w * 7 + 1;
            const endDay = Math.min((w + 1) * 7, daysInMonth[monthIndex]);

            Array.from({ length: endDay - startDay + 1 }, (_, d) => {
              const dayObj = { name: `Day ${dayCount}`, value: 1 };
              weekObj.children.push(dayObj);
              dayCount++;
            });

            weekCount++;
          });
        });
      });

      return data;
    };

    const data = generateData(2024);

    /**
     ** Option
     */
    const option = {
      series: [{
        type: 'sunburst',
        data: data[0].children,
        radius: [70, '90%'],
        label: {
          rotate: 'radial',
          minAngle: 5
        },
        itemStyle: {
          borderRadius: 7,
          borderWidth: 2
        },
      }]
    };

    /**
     ** Render Chart
     */
    chart.setOption(option);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/echarts/5.5.0/echarts.min.js" integrity="sha512-k37wQcV4v2h6jgYf5IUz1MoSKPpDs630XGSmCaCCOXxy2awgAWKHGZWr9nMyGgk3IOxA1NxdkN8r1JHgkUtMoQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

    <div id="chart" style="width: 700px; height: 700px;"></div>

<!-- end snippet -->
