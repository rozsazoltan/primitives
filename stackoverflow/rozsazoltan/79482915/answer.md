# Stack Overflow Question 79482915 — Answers

- Question ID: 79482915
- Question title: composer update on cpanel terminal wrong php version
- Question URL: https://stackoverflow.com/questions/79482915/composer-update-on-cpanel-terminal-wrong-php-version
- Question author: Kareem k
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79483154
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79482915/composer-update-on-cpanel-terminal-wrong-php-version/79483154#79483154
- Question author: Kareem k

### Answer Markdown

I assume this is a rented hosting service. You have access to your hosting. In the root directory, you should find a `.bashrc` file, which allows you to override the default aliases for yourself. (If there is no `.bashrc`, create one.)

Add the appropriate aliases for both PHP and Composer to this `.bashrc` file, like this:

```bash
alias php='/usr/local/bin/ea-php81'
alias composer='php /opt/cpanel/composer/bin/composer'
```

Now `php -v` always will get 8.1 result instead of 7.4. You will now access your Composer through the new alias php. You should know the exact path, but these are the ones I usually recommend for cPanel. I assume it should be similar.

The default PHP alias considers the version used by the server's cPanel as the main version (currently 7.4), so it can only be updated by the server administrators. However, with the `.bashrc`, you have the option to override this (to 8.1 or another version) for yourself by setting a new alias.
