# Stack Overflow Question 78400998 — Answers

- Question ID: 78400998
- Question title: Show day header in timeline fullcalendar
- Question URL: https://stackoverflow.com/questions/78400998/show-day-header-in-timeline-fullcalendar
- Question author: AlainN
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78401192
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78400998/show-day-header-in-timeline-fullcalendar/78401192#78401192
- Question author: AlainN

### Answer Markdown

With [`slotLabelFormat`](https://fullcalendar.io/docs/slotLabelFormat), you can set the value of the 1st and 2nd row separately for each type.

To set this up, you need to apply predefined rules, which you can find in [Date Formatting (fullcalendar.io)](https://fullcalendar.io/docs/date-formatting).

```js
views: {
  resourceTimelineDay:{
    slotLabelFormat: [
      {
        weekday: 'short',
        month: '2-digit',
        day: '2-digit',
        omitCommas: true, // it removes the comma after the "day" (as there is no comma by default with the week view)
      }, // top level of text
      {
        hour: 'numeric',
        minute: '2-digit',
        omitZeroMinute: true,
        meridiem: 'short'
      } // lower level of text
    ],
  },
},
```

[![result][1]][1]

Since you said you wanted it to look like `resourceTimelineWeek` view, I set up a similar first row for the `resourceTimelineDay` view. I also had to set up the second row (since if we didn't specify it, only the first would appear).

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    document.addEventListener('DOMContentLoaded', function() {
      var calendarEl = document.getElementById('calendar');

      var calendar = new FullCalendar.Calendar(calendarEl, {
        timeZone: 'UTC',
        initialView: 'resourceTimelineDay',
        aspectRatio: 1.5,
        headerToolbar: {
          left: 'prev,next',
          center: 'title',
          right: 'resourceTimelineDay,resourceTimelineWeek,resourceTimelineMonth'
        },
        editable: true,
        resourceAreaHeaderContent: 'Rooms',
        resources: 'https://fullcalendar.io/api/demo-feeds/resources.json?with-nesting&with-colors',
        events: 'https://fullcalendar.io/api/demo-feeds/events.json?single-day&for-resource-timeline',
        views: {
          resourceTimelineDay:{
            slotLabelFormat: [
              {
                weekday: 'short',
                month: '2-digit',
                day: '2-digit',
                omitCommas: true,
              }, // top level of text
              {
                hour: 'numeric',
                minute: '2-digit',
                omitZeroMinute: true,
                meridiem: 'short'
              } // lower level of text
            ]
          }
        },
      });

      calendar.render();
    });

<!-- language: lang-css -->

    html, body {
      margin: 0;
      padding: 0;
      font-family: Arial, Helvetica Neue, Helvetica, sans-serif;
      font-size: 14px;
    }

    #calendar {
      max-width: 1100px;
      margin: 40px auto;
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/fullcalendar-scheduler@6.1.11/index.global.min.js"></script>

    <div id='calendar'></div>

<!-- end snippet -->


  [1]: https://i.sstatic.net/MqVncRpB.png
