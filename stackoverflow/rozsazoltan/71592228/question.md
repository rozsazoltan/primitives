# Stack Overflow Question 71592228

- Question ID: 71592228
- Title: How can I convert CSS rules into Tailwind classes?
- URL: https://stackoverflow.com/questions/71592228/how-can-i-convert-css-rules-into-tailwind-classes
- Question author: user15444752
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have the following styles in Figma:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    button {
      display: flex;
      flex-direction: row;
      align-items: center;
      padding: 10px 16px;

      position: absolute;
      width: 227px;
      height: 40px;

      /* Button/Red */

      background: #E30513;
      /* RedBtn */

      box-shadow: 0px 4px 12px rgba(157, 84, 81, 0.44);
      border-radius: 10px;
    }

<!-- language: lang-html -->

    <button type="submit">
      Make request
    </button>

<!-- end snippet -->

I tried to rewrite these styles on tailwind for the button:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <button
      type="submit"
      class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-xl shadow-sm text-white bg-red-600 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2"
    >
      Make request
    </button>

<!-- end snippet -->

However, I have faced with problems:

- There is no tailwind `border-radius: 10px` only `rounded-lg` or `rounded-xl`.
- There is no `padding: 10px 16px;` only [pre-defined padding values](https://tailwindcss.com/docs/padding)
- No the same shadow
- No color `#E30513`

Could you explain me, how to use TailwindCSS in my case?
