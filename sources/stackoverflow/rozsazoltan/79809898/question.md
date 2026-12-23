# Stack Overflow Question 79809898

- Question ID: 79809898
- Title: How can I make pdfcrowd script to save on Windows Downloads Folder instead of the site folder
- URL: https://stackoverflow.com/questions/79809898/how-can-i-make-pdfcrowd-script-to-save-on-windows-downloads-folder-instead-of-th
- Question author: Bubu
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to create a page with pdfcrowd, which works well. The issue I have is that it saves the created PDF file inside the site folder.  
  
I want it to save to the Windows Downloads Folder instead. I have tried to find where to change the download folder in code, but couldn't.  
  
Can someone help me save the created pdf into the Windows Download Folder instead of the site folder?                 
                
```php
<?php
require "pdfcrowd.php";
                
try
{
  // Create an API client instance.
  $client = new \Pdfcrowd\HtmlToPdfClient("demo", "demo");
                
  // Specify the mapping of HTML content width to the PDF page width.
  // To fine-tune the layout, you can specify an exact viewport width, such as '960px'.
  $client->setContentViewportWidth("balanced");
                
  // Run the conversion and save the result to a file.
  $client->convertUrlToFile("http://www.example.com", "example.pdf");
}
catch(\Pdfcrowd\Error $why)
{
  error_log("PDFCrowd Error: {$why}");
  throw $why;
}
?>                       
```
