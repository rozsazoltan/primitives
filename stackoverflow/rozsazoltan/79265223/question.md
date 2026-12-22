# Stack Overflow Question 79265223

- Question ID: 79265223
- Title: PhpSpreadsheet only save the first worksheet as csv
- URL: https://stackoverflow.com/questions/79265223/phpspreadsheet-only-save-the-first-worksheet-as-csv
- Question author: user28698937
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I tried to save a specific worksheet from an XLSX as CSV.
First I tried to use `setActiveSheetIndexByName()` function to set active sheet and call the writer method of `\PhpOffice\PhpSpreadsheet\Writer\Csv`, but no luck. Somehow the writer save the first worksheet. I tried indexing by name, by number, but not a little difference.

Now there is a code I experimenting with:

```php
$reader = \PhpOffice\PhpSpreadsheet\IOFactory::createReader("Xlsx");
$reader->setReadDataOnly(true);

$spreadsheet = $reader->load('infile.xlsx');
foreach($spreadsheet->getAllSheets() as $sheet)
{
   $spreadsheet->setActiveSheetIndexByName($sheet->getTitle());
   $activeSheet = $spreadsheet->getActiveSheet();
   $title = $activeSheetgetTitle();
   echo $title . PHP_EOL;
   $writer = new \PhpOffice\PhpSpreadsheet\Writer\Csv($spreadsheet);
   $writer->save($title . '.csv', 2);
}
```

The console output is as I expected: the list of spreadsheet names.
The file system output is almost as I expected:  a lot of CSV files with proper names.
However the content is the same. I mean bit by bit the same content as the first worksheet. No matter if I change the active sheet.

**My question is, how can I save CSV file based on a speficict worksheet?**

UPDATE:
If I reorder the worksheets on workbook, I got the CSV I need. But this is merely an instant hack, and it will not work when I'll need to work with more worksheet.
