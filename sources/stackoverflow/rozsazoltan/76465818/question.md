# Stack Overflow Question 76465818

- Question ID: 76465818
- Title: laravel remove public from sub folder url
- URL: https://stackoverflow.com/questions/76465818/laravel-remove-public-from-sub-folder-url
- Question author: Andrew
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have two laravel 10 projects in the same domain cms and website i access the images and files from cms side that url show `domain.com/cms/public/storage/pages/press/root_1683963515doc.pdf`  here i remove the public from url and the cms domain like `domain.com/cms/public/login` without move the file from the public folder how we change the url with out public and whic project htacces file is use to change the url here i write in cms htacces file like

    RewriteEngine On
    RewriteBase /cms/
    
    RewriteCond %{REQUEST_URI} !^/public/
    RewriteRule ^(.*)$ public/$1 [L]
    
    RewriteEngine On
    RewriteCond %{REQUEST_URI} !^/public/
    RewriteRule ^(.*)$ /public/$1 [L,QSA]

but it not working i put `domain.com/cms/login` show 404 page, any way to solve this issue?
