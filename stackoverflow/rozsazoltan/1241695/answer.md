# Stack Overflow Question 1241695 — Answers

- Question ID: 1241695
- Question title: default as first option in switch statement?
- Question URL: https://stackoverflow.com/questions/1241695/default-as-first-option-in-switch-statement
- Question author: Josh
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79548025
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/1241695/default-as-first-option-in-switch-statement/79548025#79548025
- Question author: Josh

### Answer Markdown

Although the question is primarily related to switch, I believe that starting from PHP 8.x, using match provides a better syntax; provided that we only want to execute the specific case for each.

* [PHP 8: `match() { ... }`](https://www.php.net/manual/en/control-structures.match.php) - PHP Manual

The cases for `kind1` and `default` can be combined as follows:

```php
$result = match($kind) {
    default => 'Do something for kind1', // kind1 or default
    'kind2' => 'Do something for kind2',
};
```

In a `match`, multiple conditions can be specified separated by commas. No additional condition can be set alongside `default` because it wouldn't make sense. For example, in the case of `"kind1", default:`, it wouldn't have mattered if we had just written `default:`, so it can't be combined with anything else. I would follow the same logic in reverse for `switch`; there's little point in declaring `kind1` if it is going to be the `default` anyway.

```php
switch($kind) {
    default:
        $result = 'Do something for kind1'; // kind1 or default
        break;

    case 'kind2':
        $result = 'Do something for kind2';
        break;
}
```

Personal opinion: _I always place `default` as the last element in a `switch`. Since it doesn't apply to the other case statements, choose `default` by exclusion, not the other way around._
