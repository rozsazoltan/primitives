# Stack Overflow Question 76048926

- Question ID: 76048926
- Title: How to clear space (%20) and remove the file extension (.htm) in web url with .htaccess
- URL: https://stackoverflow.com/questions/76048926/how-to-clear-space-20-and-remove-the-file-extension-htm-in-web-url-with-h
- Question author: Toby
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to remove spaces that generates %20 and .htm extensions in my web url (links) with .htaccess 

I dont know how to write the rule for spaces but below is what I have for file extension and that is not working either. I am hosting with GoDaddy

```
RewriteEngine on
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^([^\.]+)$ $1.htm [NC,L]
```


I have tried the above .htaccess rule but it is not working.


I want to change **mysite.com/blog/what-is-bubul.html** to **mysite.com/blog/what-is-bubul**

Also clear spaces that comes up as %20 from links.
