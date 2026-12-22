# Stack Overflow Question 76420906

- Question ID: 76420906
- Title: Laravel Load Pdf in Dompdf
- URL: https://stackoverflow.com/questions/76420906/laravel-load-pdf-in-dompdf
- Question author: beginner
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

The report that I generate needs `Bookman Old Style` font. However it does not reflect in the pdf. If I just view it as an HTML, it displays the text in 'Bookman Olds Style'

    function print_ta()
    {
        //return view('calendaractivities.calendar_activities.generate_ta');

        // Create a new instance of Dompdf
        $dompdf = new Dompdf();


        // Set options for Dompdf
        $options = new Options();
        $options->setIsHtml5ParserEnabled(true);
        $options->setIsRemoteEnabled(true);
        $dompdf->setOptions($options);

        // Render the view file and convert it to HTML
        $html = view('calendaractivities.calendar_activities.generate_ta')->render();

        // Load the HTML into Dompdf
        $dompdf->loadHtml($html);

        // Render the PDF
        $dompdf->render();

        // Output the generated PDF to the browser
        $dompdf->stream('document.pdf', ['Attachment' => false]);
    }


And here is my HTML code. This page has Header in the First page only and hase Footer in every page.

    <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
     <html>

          <head>
    <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
    <title>Header & Footer test</title>

    <style>
        @page {
            margin: 10mm;
        }

        body {
            line-height: 1.3;
            /* Avoid fixed header and footer to overlap page content */
            margin-top: 10px;
            /* Adjust this value as needed */
            margin-bottom: 50px;
        }

        .first-page #header {
            position: fixed;
            top: -105px;
            left: -90px;
            width: 100%;
            height: 100px;
            /* For testing */
        }

        .other-pages #header {
            display: none;
        }

        #footer {
            position: fixed;
            bottom: 0;
            left: -90px;
            width: 100%;
            height: 70px;
            font-size: 6pt;
            color: #777;
            /* For testing */
            background: red;
        }

        /* Print progressive page numbers */
        .page-number:before {
            /* counter-increment: page; */
            content: "Pagina "counter(page);
        }

        /* table css 1 px solid black and collapse all borders */
        table {
            border-collapse: collapse;
            border: 1px solid black;
        }

        /* add border to tr th and td */
        table tr th,
        table tr td {
            border: 1px solid black;
        }

        .th_header {
            height: 2cm;
            font-size: 16.66px;
            text-decoration: underline;
            font-family: "Bookman Old Style", serif !important;
            color: red;
        }
    </style>
     </head>

    <body>
    <div class="first-page">
        <header id="header">
            
            <img src="{{ url('images/header_image.png') }}" width="123%" height="130%">
        </header>
    </div>

    <div class="other-pages">
        <header id="header">
            {{-- add an empty header for other pages --}}
        </header>
    </div>

    <footer id="footer">
        <img src="{{ url('images/footer_image.png') }}" width="123%">
    </footer>

    <div id="content">
        <br>
        <table style="width:100%">
            <tr>
                <th class="th_header" colspan="4">
                    AUTHORITY TO TRAVEL</th>
            </tr>
        </table>
    </div>
    </body>

    </html>
