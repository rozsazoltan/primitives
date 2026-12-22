# Stack Overflow Question 79466771 — Answers

- Question ID: 79466771
- Question title: All links with %20 broke on a website, what would be the best way to fix?
- Question URL: https://stackoverflow.com/questions/79466771/all-links-with-20-broke-on-a-website-what-would-be-the-best-way-to-fix
- Question author: chainmatrix
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79466909
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79466771/all-links-with-20-broke-on-a-website-what-would-be-the-best-way-to-fix/79466909#79466909
- Question author: chainmatrix

### Answer Markdown

If the question is simply how to achieve the redirect, do it like this:

```htaccess
RewriteEngine On
RewriteBase /subfolder

# Replace space to _
RewriteRule ^(.*?)\ (.*)$ /$1_$2 [L,R=302]

# http://example.com/subfolder/foo foo foo page.html
# http://example.com/subfolder/foo%20foo%20foo%20page.html

# Result: http://example.com/subfolder/foo_foo_foo_page.html
```

* 302 - temporary redirect
* 301 - permanent redirect
* `RewriteBase` is your starting folder; if you place the `.htaccess` directly in the domain's root, set it to `/`.
