# Stack Overflow Question 79622332

- Question ID: 79622332
- Title: DaisyUI and TailwindCSS min-h-0 for collapse component
- URL: https://stackoverflow.com/questions/79622332/daisyui-and-tailwindcss-min-h-0-for-collapse-component
- Question author: Tomo Česnik
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using:
- daisyui-5.0.35
- tailwindcss-4.1.6

I put a "collapse" component with smaller "text-xs" in my HTML. The problem is that there is lots of space around the text so I want to minimize that. See:

[![collapse component with empty space][1]][1]

I have this code:
```
    <div class="bg-base-100 border-base-300 collapse border text-xs">
        <input type="checkbox"/>
        <div class="collapse-title">
            How do I create an account?
        </div>
        <div class="collapse-content">
            Click the "Sign Up" button in the top right corner and follow the registration process.
        </div>
    </div>
```

The problem is that if I put "min-h-0" on the "collapse-title", nothing happens.

After some debugging, seems that checkbox has min-height set, so I also give it a class "min-h-0". Again, there is no change.

Only after I set its style to "min-height: 0px;", I can see a desired effect:

[![collapse component with no empty space][2]][2]

Can someone help explain what is happening here? Is this a bug in one of these libraries or am I misunderstanding how these properties can be overriden?

  [1]: https://i.sstatic.net/wsrdQWY8.png
  [2]: https://i.sstatic.net/7BmglzeK.png
