# Stack Overflow Question 79556563

- Question ID: 79556563
- Title: Safe keyword usage with Django-summernote inhibits word wrapping even with explicit word wrapping
- URL: https://stackoverflow.com/questions/79556563/safe-keyword-usage-with-django-summernote-inhibits-word-wrapping-even-with-expli
- Question author: meursault
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to use summernote with django and am encountering this issue where if I paste 200 words of inline lorem ipsum text as a test in the texfield, it correctly shows the text, but in a single line that is too big and goes off screen to the right.

Where as if i just paste the lorem ipsum as hard coded in the template, the word wrap works perfectly fine.

I use tailwind here:

```html
<div class="prose max-w-full break-words">
    {{ post.content | safe }}
</div>
```

The content field is a is a text field:

```py
content = models.TextField()
```

I tried adding the linebreaks keyword and setting the word-wrap to break word but it did nothing:

```html
<div class="prose max-w-full break-words" style="word-wrap: break-word;">
    {{ post.content | safe }}
</div>
```
