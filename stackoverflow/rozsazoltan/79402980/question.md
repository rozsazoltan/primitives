# Stack Overflow Question 79402980

- Question ID: 79402980
- Title: Separate color and background-color custom utility in Tailwind v4
- URL: https://stackoverflow.com/questions/79402980/separate-color-and-background-color-custom-utility-in-tailwind-v4
- Question author: David
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

So, I'm trying out Tailwind v4. In the previous v3 I was able to create separate custom classes for specific elements and their text color and background color like so:

    theme: {
      textColor: {
        'card': '#FFF',
      },
      backgroundColor: {
        'card': '#000',
      },
    }

This would generate the following classes:

    .text-card {
        color: #FFF;
    }
    .bg-card {
        background-color: #000;
    }

Now in Tailwind v4, from what I can understand, there is no way of generating separate classes for color and background-color? According to the docs I would create a custom color in the "@theme" section like:

    @theme {
        --color-card: #000;
    }

But then if I have component that looks like this:

    <div class="text-card bg-card"></div>

the generated classes would look like this, with separate classes but shared CSS variable value, so both of these values would of course be black:

    .text-card {
      color: var(--color-card);
    }
    .bg-card {
      background-color: var(--color-card);
    }

Is there any way of assigning separate color and background colors in @theme so that the utility classes was generated automatically for each class? Or do I have to manually create these utility classes manually?
