# Stack Overflow Question 72869910

- Question ID: 72869910
- Title: Not a valid Inertia response
- URL: https://stackoverflow.com/questions/72869910/not-a-valid-inertia-response
- Question author: ibrahim khalaf
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using `inertiajs/inertia-laravel` 0.6.3 with Laravel 8.40.

I get this response every time I run my test, and I have checked everything. Sometimes, I use `Assert` instead of `AssertableInertia`.

If someone could point me in the right direction, I would appreciate it.

```php
use Inertia\Testing\AssertableInertia;
use RefreshDatabase;

public function test_home_page_sponsors(): void
{
    $sponsors = Sponsor::factory()->count(5)->create();

    $this->get('/')
        ->assertInertia(fn (AssertableInertia $page) => $page
        ->component('HomePage')
        ->has('sponsors.data', 5)
        ->has(
            'sponsors.data.0',
            fn (AssertableInertia $page) => $page
                ->where('title', $sponsors[0]->title)
                ->etc()
        ));
}
```
