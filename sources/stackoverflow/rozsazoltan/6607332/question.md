# Stack Overflow Question 6607332

- Question ID: 6607332
- Title: Automatic deprecated warnings for PHP methods with @deprecated annotation
- URL: https://stackoverflow.com/questions/6607332/automatic-deprecated-warnings-for-php-methods-with-deprecated-annotation
- Question author: Gedrox
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

What are possibilities to implement helper that will raise error log with level `E_DEPRECATED` (`E_USER_DEPRECATED` in fact) when class method with annotation `@deprecated` is called?

For example for the code

    /**
     * @deprecated
     */
    public function main()
    {}

when calling the method `$obj->main()` the deprecated warning would be raised.

And yes, I know I could add a warning using code line `trigger_error()`.
