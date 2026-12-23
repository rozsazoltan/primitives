# Stack Overflow Question 79265683

- Question ID: 79265683
- Title: PHP 7 and same name for method and class
- URL: https://stackoverflow.com/questions/79265683/php-7-and-same-name-for-method-and-class
- Question author: cdarwin
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I was writing a simple hello world class with PHP, it prints Hello World twice while what I expected is it prints Hello World once.

I discovered that to obtain a correct behaviour I have to add `_contruct` and `_destruct` to the HelloWorld class. Why?

```php
class HelloWorld
{
    public function text() {
        return "Hello World";
    }

    public function helloWorld() {
        echo $this->text();
    }
}

$helloWorld = new HelloWorld();
$helloWorld->helloWorld();
```
