# Stack Overflow Question 49030812 — Answers

- Question ID: 49030812
- Question title: Clone PHP object and change a protected property on the clone
- Question URL: https://stackoverflow.com/questions/49030812/clone-php-object-and-change-a-protected-property-on-the-clone
- Question author: cottton
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79827899
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/49030812/clone-php-object-and-change-a-protected-property-on-the-clone/79827899#79827899
- Question author: cottton

### Answer Markdown

Starting from PHP 8.5, you can use the `clone()` function with "with-er" pattern, which also allows you to override individual associative values:

```php
class Example
{
    protected float $runtime;

    public function getRuntime(): float
    {
        return $this->runtime;
    }

    public function doSome(/* ... */): void
    {
        $start = microtime(true);
        // ...
        $this->runtime = 3; // microtime(true) - $start;
    }

    public function withRuntime(float $runtime): self
    {
        // PHP 8.5+ clone() with associative overrides
        return clone($this, [
            'runtime' => $runtime,
        ]);
    }
}
```

Usage ([Demo](https://3v4l.org/OLK4C#v8.5.0)):

```php
$objects = [];

$original = new Example();
var_dump($original->getRuntime()); // 0
$original->doSome();
var_dump($original->getRuntime()); // 3

$clone = $original->withRuntime(2.22);
var_dump($clone->getRuntime());    // 2.22
```

References:
* https://www.php.net/releases/8.5/en.php#clone-with
* https://wiki.php.net/rfc/clone_with_v2
