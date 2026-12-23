# Stack Overflow Question 79265223 — Answers

- Question ID: 79265223
- Question title: PhpSpreadsheet only save the first worksheet as csv
- Question URL: https://stackoverflow.com/questions/79265223/phpspreadsheet-only-save-the-first-worksheet-as-csv
- Question author: user28698937
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79265540
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79265223/phpspreadsheet-only-save-the-first-worksheet-as-csv/79265540#79265540
- Question author: user28698937

### Answer Markdown

> ##### Write a specific worksheet
> CSV files can only contain one worksheet. Therefore, you can specify which sheet to write to CSV:
> ```php
> $writer->setSheetIndex(0); // default is 0
> ```
> <hr>
>
> Source: [Reading and Writing to file](https://phpspreadsheet.readthedocs.io/en/latest/topics/reading-and-writing-to-file/) - PhpSpreadsheet Docs

```
$writer = new \PhpOffice\PhpSpreadsheet\Writer\Csv($spreadsheet);

$currentSheetIndex = $spreadsheet->getActiveSheetIndex();
$writer->setSheetIndex($currentSheetIndex); // or any other one

$writer->save("title.csv");
```

* [`PhpOffice\PhpSpreadsheet\Writer\Csv` default `sheetIndex`](https://github.com/PHPOffice/PhpSpreadsheet/blob/master/src/PhpSpreadsheet/Writer/Csv.php#L35) - GitHub
* [`setSheetIndex`](https://github.com/PHPOffice/PhpSpreadsheet/blob/master/src/PhpSpreadsheet/Writer/Csv.php#L241) - GitHub
