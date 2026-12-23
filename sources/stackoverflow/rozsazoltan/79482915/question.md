# Stack Overflow Question 79482915

- Question ID: 79482915
- Title: composer update on cpanel terminal wrong php version
- URL: https://stackoverflow.com/questions/79482915/composer-update-on-cpanel-terminal-wrong-php-version
- Question author: Kareem k
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In cpanel i changed php version from MultiPHP Manager of my domain.com to 8.1
but when i connect terminal and try to upgrade magento version giving me error of old php version
```
Problem 1
    - Root composer.json requires magento/product-community-edition 2.4.7-p4 -> satisfiable by magento/product-community-edition[2.4.7-p4].
    - magento/product-community-edition 2.4.7-p4 requires php ~8.1.0||~8.2.0||~8.3.0 -> your php version (7.4.33) does not satisfy that requirement.
```

when i cd to domain and run php -v it says 8.1
but when i go back to root directory and php -v it says 7.4


i tried 
/usr/local/bin/ea-php81 /opt/cpanel/composer/bin/composer update
and still takin old php version

[![enter image description here][1]][1]


  [1]: https://i.sstatic.net/xQDa1viI.png
