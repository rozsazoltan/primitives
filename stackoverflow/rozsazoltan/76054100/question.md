# Stack Overflow Question 76054100

- Question ID: 76054100
- Title: How to merge the empty header
- URL: https://stackoverflow.com/questions/76054100/how-to-merge-the-empty-header
- Question author: Kalaiyarasan Annadurai
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

    export const Columns = [
        {
            Header:"Id",
            // accessor:'id',
            columns:[
                {
                    Header:'Id1',
                    accessor:'id'
                },
                {
                    Header:'Id2',
                    // accessor:'id'
                },
            ]
        },
        {
            Header:"First Name",
            accessor:'first_name',
            colSpan:2
        },
        {
            Header:"Last Name",
            accessor:'last_name'
        },
        {
            Header:"Email",
            accessor:'email'
        },
        {
            Header:"Gender",
            accessor:'gender'
        }
    ]


This logic renders the table using react-table libary. I need to remove the empty header above the First Name, Last Name, Email and Gender. For reference I attached an image below [image](https://i.sstatic.net/d3r8l.png).

I tried to render the data using react table and when I have a sub column for id, I got empty headers for rest of the columns now. In order to remove the empty headers what should I do?
