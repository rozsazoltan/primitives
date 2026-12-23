# Stack Overflow Question 79516049 — Answers

- Question ID: 79516049
- Question title: How to apply linear-gradient 'to left' in tailwind?
- Question URL: https://stackoverflow.com/questions/79516049/how-to-apply-linear-gradient-to-left-in-tailwind
- Question author: Ash
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79516488
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79516049/how-to-apply-linear-gradient-to-left-in-tailwind/79516488#79516488
- Question author: Ash

### Answer Markdown

Your code places it to the left by default. To position it on the right, either swap the colors or use `to left`.

To apply it on both sides, it needs to extend across the entire width, meaning it should logically start and end with transparency.

```
(from 90deg) to_right:
- left side: 0% (from)
- right side: 100% (to)

(from 270deg) to_left:
- left side: 100% (to)
- right side: 0% (from)
```

```
transparent 0%, #000 40%, #000 60%, transparent 100%
    /\                  /\                  /\
 left side            center             right side
```
See my example below:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="
      w-64 h-16 bg-yellow-100 text-center
      [mask-image:linear-gradient(to_right,transparent_0%,#000_40%)]
    ">Left side</div>

    <div class="
      w-64 h-16 bg-yellow-200  text-center
      [mask-image:linear-gradient(to_left,transparent_0%,#000_40%)]
    ">Right Side</div>

    <div class="
      w-64 h-16 bg-yellow-300  text-center
      [mask-image:linear-gradient(to_right,transparent_0%,#000_40%,#000_60%,transparent_100%)]
    ">
      Left & Right Side
    </div>

<!-- end snippet -->

To increase the transparent area, you need to increase the percentage on the left side and decrease it on the right side, following the example above. This is because the percentage indicates the point where the color blending starts.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="
      w-64 h-16 bg-yellow-300  text-center
      [mask-image:linear-gradient(to_right,transparent_10%,#000_40%,#000_60%,transparent_90%)]
      // transparent_10% first color from left side
    ">
      Left & Right Side (to_right)
    </div>
    <div class="
      w-64 h-16 bg-yellow-300  text-center
      [mask-image:linear-gradient(to_left,transparent_10%,#000_40%,#000_60%,transparent_90%)]
      // transparent_10% first color from right side
    ">
      Left & Right Side (to_left)
    </div>

<!-- end snippet -->
