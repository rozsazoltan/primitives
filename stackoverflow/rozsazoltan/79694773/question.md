# Stack Overflow Question 79694773

- Question ID: 79694773
- Title: How to create custom font classes in Tailwind CLI?
- URL: https://stackoverflow.com/questions/79694773/how-to-create-custom-font-classes-in-tailwind-cli
- Question author: idknojust
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Tailwind CLI for my project. Currently, when I want to apply a custom font (for example, Montserrat), I have to write it like this:

```html
<div class="font-[Montserrat]">Text</div>
```

I would like to define custom utility classes like font-montserrat so that I could simply write:

```html
<div class="font-montserrat">Text</div>
```

My question is: how can I configure Tailwind to add such custom font utility classes? Do I need to create a `tailwind.config.js` file for this (I don’t have one yet because I’m using the CLI)? And how exactly do I generate or create that config file?
