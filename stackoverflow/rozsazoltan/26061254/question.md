# Stack Overflow Question 26061254

- Question ID: 26061254
- Title: Ignore Parent onClick event when Child element is clicked
- URL: https://stackoverflow.com/questions/26061254/ignore-parent-onclick-event-when-child-element-is-clicked
- Question author: Tom Rudge
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Please see - http://www.bootply.com/dR7fxjP1bk

By clicking any of the div.rows (lets call this parent), an onClick event is activated, for demo purposes an alert pops up.

Within the row an accordion collapses when the "info" (orange button) is clicked (lets call this child), but the problem is that the parents alert triggers.

I need the info button not to trigger the alert, only when anywhere else is clicked the alert appears.

I've tried various ways such as using (e)stopPropagation .on .off calls etc... I'm  not the best jquery guy so need a little help getting this to work - and also help me learn something!

    <div class="row ticket-selector" onclick="alert('Hello World!');">
    	<a data-toggle="collapse" data-parent="#ticket-panel" href="#collapseOne" class="tickets-more"><span class="halflings info-sign orange"></span></a>
    </div>

The above is the jist - but see for better understanding - http://www.bootply.com/dR7fxjP1bk
