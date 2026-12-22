# Stack Overflow Question 79809898 — Answers

- Question ID: 79809898
- Question title: How can I make pdfcrowd script to save on Windows Downloads Folder instead of the site folder
- Question URL: https://stackoverflow.com/questions/79809898/how-can-i-make-pdfcrowd-script-to-save-on-windows-downloads-folder-instead-of-th
- Question author: Bubu
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79809907
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79809898/how-can-i-make-pdfcrowd-script-to-save-on-windows-downloads-folder-instead-of-th/79809907#79809907
- Question author: Bubu

### Answer Markdown

The [`convertUrlToFile`](https://pdfcrowd.com/api/html-to-pdf-php/ref/#convert_url_to_file) function creates a file that the server can save and then deliver to the visitor through a public URL.

In contrast, [`convertUrlToStream`](https://pdfcrowd.com/api/html-to-pdf-php/ref/#convert_url_to_stream) only generates the file's content and returns it directly as a response to the request.

For the complete set of functions, refer to the API reference:
* [API reference for `class HtmlToPdfClient`](https://pdfcrowd.com/api/html-to-pdf-php/ref/#conversion-input)

For a stream, you need to specify to the browser what file type the stream contains, so that it starts the download with the correct file name and format:

```php
<?php
require "pdfcrowd.php";

try
{
    $client = new \Pdfcrowd\HtmlToPdfClient("demo", "demo");
    $client->setContentViewportWidth("balanced");

    // Set HTTP headers so the browser treats the response as a file download
    header("Content-Type: application/pdf");
    header("Content-Disposition: attachment; filename=\"example.pdf\"");

    // Convert a URL and send the resulting PDF directly to the browser output stream
    $client->convertUrlToStream("http://www.example.com", fopen("php://output", "wb"));
}
catch(\Pdfcrowd\Error $why)
{
    error_log("PDFCrowd Error: {$why}");
    echo "PDF generation error: {$why}";
}
```
