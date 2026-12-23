# Stack Overflow Question 76692609

- Question ID: 76692609
- Title: CSS right prop not working when position: sticky
- URL: https://stackoverflow.com/questions/76692609/css-right-prop-not-working-when-position-sticky
- Question author: powerfulH
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown


I am trying to align a sticky button to the right, but the right CSS property not working only the left is

Please let me know why, and How can I solve?

Example Below

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-html -->

    <!DOCTYPE html>
    <html lang="en">
    <head>
    	<meta charset="UTF-8">
    	<meta name="viewport" content="width=device-width, initial-scale=1.0">
    	<title>Document</title>
    </head>
    <body style="padding: 20px;">
    	<div style="background-color: whitesmoke; width: 400px; position: relative; max-height: 200px; overflow: auto;">
    		<ul>
    			<li style="margin-bottom: 60px;">1</li>
    			<li style="margin-bottom: 60px;">1</li>
    			<li style="margin-bottom: 60px;">1</li>
    		</ul>
    		<!-- bottom: 20px; left: 20px; working! -->
    		<button style="position: sticky; bottom: 20px; left: 20px;">btn</button>
    	</div>

    	<div style="background-color: whitesmoke; width: 400px; position: relative; max-height: 200px; overflow: auto;">
    		<ul>
    			<li style="margin-bottom: 60px;">1</li>
    			<li style="margin-bottom: 60px;">1</li>
    			<li style="margin-bottom: 60px;">1</li>
    		</ul>
    		<!-- right: 20px; Not working 😢 (bottom: 20px; always working) -->
    		<button style="position: sticky; bottom: 20px; right: 20px;">btn</button>
    	</div>
    </body>
    </html>

<!-- end snippet -->
