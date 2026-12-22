# Stack Overflow Question 79627226

- Question ID: 79627226
- Title: Laravel Livewire Starter Kit - Tailwind broken out of the box?
- URL: https://stackoverflow.com/questions/79627226/laravel-livewire-starter-kit-tailwind-broken-out-of-the-box
- Question author: Chris
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've come across a very strange issue working on a new project with the Laravel Livewire starter kit. It appears that Tailwind is not working out of the box?

After doing a fresh `laravel new test` command, selecting Livewire and Volt, and putting the following code into the `welcome.blade.php`, I'm finding that styles are not being applied, or being overridden altogether.

```html
<h1 class="text-red-500 text-4xl">
  Tailwind alive?
</h1>
```

The text is neither being rendered red or in 4xl size. I have also tried wrapping in `<p>` instead of `<h1>`.

What the heck is going wrong here?
