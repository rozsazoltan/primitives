# Stack Overflow Question 79621341

- Question ID: 79621341
- Title: How to use a variable from a script tag in Astro component in the HTML of the same Astro component
- URL: https://stackoverflow.com/questions/79621341/how-to-use-a-variable-from-a-script-tag-in-astro-component-in-the-html-of-the-sa
- Question author: meez
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In my [Astro][1] project I need a *dynamic* height for a certain html element.

I have this `<script>` tag in my Astro component:

    <script>
      let height = 0;
    
      if (typeof document !== 'undefined') {
        const titleContainer = document.getElementById('my-container');
        height = titleContainer?.offsetHeight ?? 0;
      }
      console.log(height);
    </script>

But how then use the variable `height ` in my Astro component HTML like:

    <div class=`hidden lg:block pt-[${height}px]`>


  [1]: https://docs.astro.build/en/guides/client-side-scripts/#using-script-in-astro
