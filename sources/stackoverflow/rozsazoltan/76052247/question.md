# Stack Overflow Question 76052247

- Question ID: 76052247
- Title: CSS code to modify reading from english digits to danish digits
- URL: https://stackoverflow.com/questions/76052247/css-code-to-modify-reading-from-english-digits-to-danish-digits
- Question author: Jacob
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In a software i have a CSS code that should create color formatting in a spreadsheet (the spreadsheet is included in a html report created from the software). 
I have the needed CSS code which works for reports in english. But i face an issue hence the danish digits are like this (4,1) instead of (4.1), hence the language code in the software is danish, the code don't work as it can't read digits as (4,1). Is there a way i can change the code so it reads "danish" digits instead of english? (there is a danish and a english version of the report, and i need the danish version to work and i cant remove the danish language package from the software). 

The code below is the one used, which is not working on dansih digits. If i just modify the digits in the code to (3,5) the formatting is not working. Is there a way to modify the code so the formatiing is based on danish digits? 
I have very limited understanding of coding :-) Any help is really appriciated. 

    
```
&quot;<style type="text/css">
div.SpreadsheetBlockRow.TableContainer table{
	font-size: 8pt;
}
</style>
<script type="text/javascript">
  window.onload = function() {
    var tableCells = document.querySelectorAll('div.SpreadsheetBlockRow.TableContainer td'),
      tableCellsArray = Array.from(tableCells),
      number;
    tableCellsArray.forEach(function(cell) {
      number = Number(cell.textContent);
      if (number <= 2.99){
        cell.style.backgroundColor = '#244061';
      }
      else if (number >= 3 && number <= 3.499){
        cell.style.backgroundColor = '#366092';
      }
       else if (number >= 3.5 && number <= 3.99){
        cell.style.backgroundColor = '#95b3d7';
      }
      else if (number >= 4 && number <= 4.499){
        cell.style.backgroundColor = '#b8cce4';
      }
      else if (number >= 4.5 && number <= 5){
        cell.style.backgroundColor = '#dbe5f1';
      }
    });
  };
</script>&quot; 
```
   


I expect the color formatting to work in the danish version of the report, but there is just no formatting when i just change the digits in the code from (4.1) to (4,1)
