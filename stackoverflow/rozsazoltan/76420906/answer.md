# Stack Overflow Question 76420906 — Answers

- Question ID: 76420906
- Question title: Laravel Load Pdf in Dompdf
- Question URL: https://stackoverflow.com/questions/76420906/laravel-load-pdf-in-dompdf
- Question author: beginner
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76421202
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76420906/laravel-load-pdf-in-dompdf/76421202#76421202
- Question author: beginner

### Answer Markdown

### How to include custom font to HTML

We can always specify the font type for HTML code using CSS. In the case of a custom font type, there must always be a file containing the font type, to which you can assign a name in CSS that you will refer to later when specifying the font-family.

##### Example for Declare MyCustomFont
```css
@font-face {
  font-family: MyCustomFont;
  src: url(http://mydomainname.com/storage/fonts/MyCustomFont.ttf) format('truetype');
}
```

##### Example for Using MyCustomFont
```css
.classname {
  font-family: MyCustomFont;
}
```

[What is @font-face?](https://www.w3schools.com/cssref/css3_pr_font-face_rule.php)

### Enable custom Font using on DOMPDF

```php
$options = $dompdf->getOptions();

// It enables all file type of fonts using
$options->set('defaultMediaType', 'all');

// It enables font subsetting, which means that only the characters you actually use will be included in the generated PDF
$options->set('isFontSubsettingEnabled', true);
```

### Set Folder of Fonts on DOMPDF

If your fonts stored on `storage/app/public/fonts` folder, what can call from `public` as `storage/fonts` by symbolic link.

```php
$options = $dompdf->getOptions();
$options->setFontCache(storage_path('fonts'));
$options->set('isRemoteEnabled', true);
$options->set('pdfBackend', 'CPDF');
$options->setChroot([
  'resources/views/',
  storage_path('fonts'),
]);
```

[Dompdf Custom Font Loading - Issue](https://github.com/dompdf/dompdf/issues/2773#issuecomment-1040562521) 

### WOFF or TTF using better to PDF?


I am attaching [@K J](https://stackoverflow.com/users/10802527/k-j)'s excellent insight on the supported font formats used in PDF.

> I encourage older PDF.TTF fonts not modern HTML.WOFF as many variants of woff will not be acceptable for older PDF usage where only TTF was acceptable as an alternative for imbedding
