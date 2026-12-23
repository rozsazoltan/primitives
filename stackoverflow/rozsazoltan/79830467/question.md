# Stack Overflow Question 79830467

- Question ID: 79830467
- Title: Replace Laravel's default email validation policy
- URL: https://stackoverflow.com/questions/79830467/replace-laravels-default-email-validation-policy
- Question author: JohnSmith
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

By default, Laravel's email validation does not fail on invalid email, eg 'example@example'.

```
$data = ['email' => 'example@example'];
$rules = ['email' => 'email'];
$v = Validator::make($data, $rules); // success
```

This would be ok, but it should be default:
```
$data = ['email' => 'example@example'];
$rules = ['email' => 'email:filter'];
$v = Validator::make($data, $rules); // fails
```

How can I set default e-mail validation policy?

Laravel version is 7.
