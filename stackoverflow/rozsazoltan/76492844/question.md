# Stack Overflow Question 76492844

- Question ID: 76492844
- Title: How can I split these columns from my table only in certain rows?
- URL: https://stackoverflow.com/questions/76492844/how-can-i-split-these-columns-from-my-table-only-in-certain-rows
- Question author: mardasubasi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm new to HTML and would like to create a table that looks like the one in this picture: 

![Table image](https://i.sstatic.net/e6F1i.png)

I have a close attempt, but some columns in the middle are merged unlike the table shown in the bottom of the picture. I want my code to have split columns like in that bottom table.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-html -->

    <h6>↓ My Table ↓</h6>
    <table border="3">
      <tr align="center">
        <th colspan="7">Element</th>
      </tr>
      <tr>
        <th>I</th>
        <th>II</th>
        <th>III IV V</th>
        <th>VI</th>
        <th>VII</th>
      </tr>
      <tr>
        <td>H</td>
        <td>&nbsp;</td>
        <td rowspan="3">Periyodik Element<br><center>Tablosu</center></td>
        <td>`&nbsp;`</td>
        <td>He</td>
      </tr>
      <tr>
        <td>Li</td>
        <td>Be</td>
        <td>B</td>
        <td>Ne</td>
      </tr>
      <tr>
        <td>Ne</td>
        <td>Mg</td>
        <td>Al</td>
        <td>Ar</td>
      </tr>
      <tr>
        <td>K</td>
        <td>Ca</td>
        <td><center>Sc &nbsp;Ti &nbsp;V</center></td>
        <td>Ga</td>
        <td>Kr</td>
      </tr>
    </table>

<!-- end snippet -->
