# Stack Overflow Question 79830467 — Answers

- Question ID: 79830467
- Question title: Replace Laravel's default email validation policy
- Question URL: https://stackoverflow.com/questions/79830467/replace-laravels-default-email-validation-policy
- Question author: JohnSmith
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79830502
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79830467/replace-laravels-default-email-validation-policy/79830502#79830502
- Question author: JohnSmith

### Answer Markdown

Laravel 7 relies on the [egulias/EmailValidator](https://github.com/egulias/EmailValidator) package for email validation. By default, the `email` rule is a shorthand for `email:rfc`. That's why using the stricter `email:filter` can catch invalid domain addresses.

* [Laravel 7.x `ValidatesAttributes`](https://github.com/laravel/framework/blob/7.x/src/Illuminate/Validation/Concerns/ValidatesAttributes.php#L630-L667)

You can introduce a new rule, but this does not solve the `email` problem - instead of creating a new rule, you can already use `email:filter`.

There is no way to override it directly. You could issue a patch for Laravel 7 that modifies the relevant part of the `ValidatesAttributes` file I quoted earlier.

Composer doesn't support this out of the box, but the [`cweagans/composer-patches`](https://github.com/cweagans/composer-patches) package adds this capability.

```none
composer require cweagans/composer-patches:~1.0
```

(A 2.x already requires PHP 8 support. Docs for 1.x: [README.md](https://github.com/cweagans/composer-patches/blob/1.x/README.md))

**composer.json**

```json
{
  "require": {
    "laravel/framework": "^7.30.7",
    "cweagans/composer-patches": "^1.0"
  },
  "extra": {
    "patches": {
      "laravel/framework": {
        "change-validation-email-default": "patches/laravel-framework-7-change-validation-email-default.patch"
      }
    }
  }
}
```

**patches/laravel-framework-7-change-validation-email-default.patch**
```patch
--- a/src/Illuminate/Validation/Concerns/ValidatesAttributes.php
+++ b/src/Illuminate/Validation/Concerns/ValidatesAttributes.php
@@ -661,7 +661,7 @@ public function validateEmail($attribute, $value, $parameters)
                 }
             })
             ->values()
-            ->all() ?: [new RFCValidation()];
+            ->all() ?: [new FilterEmailValidation()];
 
         return (new EmailValidator)->isValid($value, new MultipleValidationWithAnd($validations));
     }
```

The settings will be applied automatically when running `composer install`, or you can apply them manually using the (1) `composer patches-relock` and (2) `composer patch:reapply` command.

**Note**: _If the Laravel 7 `ValidatesAttributes` class ever receives an update, the patch file will need to be recreated. The simplest way is by using the `git --diff` command, or by creating a fork where you commit your modification, and when viewing that commit you can append `.patch` to the end of the URL._

**Note**: _The patch file included in the answer was created after the 2021-12-06 commit, so it is valid for v7.30.6 and v7.30.7. (v7.30.6 also contained updates for the `ValidatesAttributes` class)_

And then this way the `email` rule will point to `email:filter` instead of `email:rfc`.
