# Stack Overflow Question 78400998

- Question ID: 78400998
- Title: Show day header in timeline fullcalendar
- URL: https://stackoverflow.com/questions/78400998/show-day-header-in-timeline-fullcalendar
- Question author: AlainN
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Is there a way to display the day in the header of the resource timeline when using [fullcalendar](https://fullcalendar.io/) in single day mode?

### Week display (Thats OK.)
 
![place of header](https://i.sstatic.net/M6Bn4Bfp.png)

### Days display (The header is missing from here.)

![where is my header](https://i.sstatic.net/Kn8EStuG.png)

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
        events: 'https://fullcalendar.io/api/demo-feeds/events.json?single-day&for-resource-timeline'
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
