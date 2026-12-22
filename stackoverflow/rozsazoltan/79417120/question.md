# Stack Overflow Question 79417120

- Question ID: 79417120
- Title: FullCalendar Content Customization
- URL: https://stackoverflow.com/questions/79417120/fullcalendar-content-customization
- Question author: Alula48
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Description: I'm trying to customize the calendar of my app using [FullCalendar](https://fullcalendar.io/) -- particularly to make the table borders vanish, to center the day within the cell and let it have a circular white background. But I can't seem to get rid of the event content box below it, or scale the calendar properly so there wouldn't be scroll bars. I tried adding css properties onto `globals.css`, but that didn't work. I think each component is supposed to handle its own styling.

[![The screenshot from localhost](https://i.sstatic.net/Lhna9nqd.png)](https://i.sstatic.net/Lhna9nqd.png)

[![The theme I'm going for](https://i.sstatic.net/bZqMMp5U.png)](https://i.sstatic.net/bZqMMp5U.png)

I tried to find out which property values I could customize. I can set the `dayCellClassNames` and `dayCellContent`, but the result is as you see above.


```
const renderDayCellContent = () => {
    return (
      <div className="bg-black w-full h-full">
        <span className="font-bold text-white">Day Cell</span>
      </div>
    );
  };

function renderEventContent(eventInfo) {
    return (
      <>
        {/* <b>{eventInfo.event}</b> */}
        <i className="text-green-500">{eventInfo.event.title}</i>
      </>
    );
  }
<FullCalendar
            plugins={[dayGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            weekends={true}
            aspectRatio={1.5}
            // events={events}
            selectable={true}
            select={handleDateSelect}
            themeSystem="standard"
            headerToolbar={{
              start: "title",
            }}
            
            dayCellClassNames={"bg-black text-[#525455] w-8 h-8"}
            eventClassNames={"bg-black text-[#525455] w-8 h-8"}
            viewClassNames={"bg-opacity-0 text-white"}
            dayCellContent={renderDayCellContent}
            contentHeight={270}
            eventContent={renderEventContent}
          />
```


If you have any idea on what I'm probably doing wrong, or a source that discusses the calendar components handling their own customization, please share.
