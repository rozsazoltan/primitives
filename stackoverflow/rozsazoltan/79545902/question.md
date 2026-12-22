# Stack Overflow Question 79545902

- Question ID: 79545902
- Title: Flyonui (Tailwindcss) collapse-open:rotate-180 not work
- URL: https://stackoverflow.com/questions/79545902/flyonui-tailwindcss-collapse-openrotate-180-not-work
- Question author: mabu95
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a problem with the Collapse component in FlyonUI. I'm using the following code:

```
<button type="button" class="collapse-toggle btn btn-primary" id="shadow-collapse" aria-expanded="false" aria-controls="shadow-collapse-heading" data-collapse="#shadow-collapse-heading" >
    Collapse
    <span class="icon-[tabler--chevron-down] collapse-open:rotate-180 size-4"></span>
</button>

<div id="shadow-collapse-heading" class="collapse hidden w-full overflow-hidden transition-[height] duration-300" aria-labelledby="shadow-collapse" >
    <div class="bg-primary/20 mt-3 rounded-md p-3">
        <p class="text-primary">
            The collapsible body remains concealed by default until the collapse plugin dynamically adds specific classes.
            These classes are instrumental in styling each element, dictating the overall appearance, and managing visibility
            through CSS transitions.
        </p>
    </div>
</div>
```

However, when I press the button, the animation for the icon doesn't work.
I'm using Laravel 11, Tailwind v4, FlyonUI v2, and SASS.
