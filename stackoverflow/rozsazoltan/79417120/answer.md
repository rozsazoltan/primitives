# Stack Overflow Question 79417120 — Answers

- Question ID: 79417120
- Question title: FullCalendar Content Customization
- Question URL: https://stackoverflow.com/questions/79417120/fullcalendar-content-customization
- Question author: Alula48
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79417272
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79417120/fullcalendar-content-customization/79417272#79417272
- Question author: Alula48

### Answer Markdown

I created a quick example using only FullCalendar and TailwindCSS, without React, to modify the appropriate classes. Among them, I implemented:
* Removing borders (`.fc-scrollgrid`, `.fc-theme-standard td`, `.fc-theme-standard th`, `.fc-col-header-cell`, `.fc-daygrid-day`)
* Smaller sizing (`#calendar`)
* Different background and font colors (`#calendar`, `.fc-col-header-cell`, `.fc-daygrid-day`)
* Hiding the yellow 'today' highlight (`.fc-daygrid-day.fc-day-today`)
* Adding a white background 'today' highlight (`.fc-daygrid-day-top`)
* Centering the dates (`.fc-daygrid-day-top`)
* Better padding and rounding (`.fc-toolbar`)
* Rounding the first and last selected dates (`.fc-highlight`)

From your provided reproduction, I couldn't figure out which 'scrollbar' needs to be removed. I don't have a scrollbar. It's likely that the div you're placing the calendar in doesn't allow overflow.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.addEventListener('DOMContentLoaded', function () {
      const calendarEl = document.getElementById('calendar');

      const calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        weekends: true,
        selectable: true,
        // Customizing the toolbar: title on the left, prev/next buttons on the right
        headerToolbar: {
          left: 'title',
          right: 'prev,next'
        },
        dayCellContent: function (arg) {
          return arg.dayNumberText;
        },
        eventContent: function () {
          return '';
        }
      });

      calendar.render();
    });

<!-- language: lang-css -->

    body {
      padding: 10px;
      background-color: #444;
    }
    .fc-license-message {
      display: none !important;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <script src="https://cdn.jsdelivr.net/npm/fullcalendar-scheduler@6.1.11/index.global.min.js"></script>
    <style type="text/tailwindcss">
    /* Resizing */
    #calendar {
      width: 400px;
      @apply py-3 rounded-lg;
    }

    /* Removing borders */
    .fc-scrollgrid,
    .fc-theme-standard td,
    .fc-theme-standard th,
    .fc-col-header-cell,
    .fc-daygrid-day {
      @apply !border-none;
    }
    .fc-col-header-cell,
    .fc-daygrid-day {
      @apply !w-2 !h-2;
    }

    /* Centering the date; for this, it's necessary to hide the events div (which would appear under the day, but doesn't fit there) */
    .fc-event,
    .fc-daygrid-day-events {
      @apply hidden;
    }
    .fc-daygrid-day-top {
      @apply absolute top-1/2 left-1/2 -translate-1/2 flex items-center justify-center w-10 h-10;
    }

    /* Removing the yellow background from today */
    .fc-daygrid-day.fc-day-today {
      @apply !bg-transparent;
    }
    .fc-daygrid-day.fc-day-today .fc-daygrid-day-top {
      @apply text-black bg-white rounded-full;
    }

    /* Rounding the first and last of the selected dates */
    .fc-daygrid-day-bg > .fc-daygrid-bg-harness > .fc-highlight {
      @apply first:rounded-tl-lg first:rounded-bl-lg last:rounded-tr-lg last:rounded-br-lg;
    }

    /* Header formatting */
    .fc-toolbar {
      @apply px-3;
    }
    .fc-button {
      @apply !border-none !bg-transparent;
    }

    /* Fixing font colors */
    .fc-col-header-cell {
      @apply text-stone-300 font-medium;
    }
    .fc-daygrid-day {
      @apply text-stone-400;
    }
    </style>
    <div id='calendar' class="bg-stone-900 text-white"></div>

<!-- end snippet -->
