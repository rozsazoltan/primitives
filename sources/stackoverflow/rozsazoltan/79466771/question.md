# Stack Overflow Question 79466771

- Question ID: 79466771
- Title: All links with %20 broke on a website, what would be the best way to fix?
- URL: https://stackoverflow.com/questions/79466771/all-links-with-20-broke-on-a-website-what-would-be-the-best-way-to-fix
- Question author: chainmatrix
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

All links containing %20 broke overnight on a web site with hundreds of pages and thousands of cross links. When contacted, the web hosting company guessed it has something to do with a Debian update on their servers, but could not help in any way. Renaming the affected pages is doable (for example, replacing the %20 with an underscore _), but updating all the links on every page manually is not a feasible task. Would it be possible to fix the links after the file name change on the server side with some kind of mass redirect for affected pages? Or would it be possible to update all affected links within all the pages (they are in multiple nested directories) on the server side with some kind of script? The server seems to be running on Debian 12.9 now.

More details: pages with %20 (foosite.com/subfolder/foo%20page.html) in their name no longer work (simply result in "File not found", even though the pages exist and are unchanged). I have tested that replacing %20 in the filename with underscore _ does fix the situation (foosite.com/subfolder/foo_page.html), but I would need a way to avoid fixing all the links to the changed filenames on every page manually on the site after renaming the pages. Server is Apache, .htaccess and PHP are available.

Site was created with Notepad++, and it worked just fine for years. Content has not been changed for months, so the change that broke it was something done by the web hosting company. They are very unhelpful and can't really be relied, so I need to find a way to fix the situation myself.
