# Stack Overflow Question 75664539 — Answers

- Question ID: 75664539
- Question title: Tailwind CSS, class precedence is not respected
- Question URL: https://stackoverflow.com/questions/75664539/tailwind-css-class-precedence-is-not-respected
- Question author: Michael Seltenreich
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79641701
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75664539/tailwind-css-class-precedence-is-not-respected/79641701#79641701
- Question author: Michael Seltenreich

### Answer Markdown

In this answer, I mainly offer a solution to the problem raised in the question. I've tried to explain the underlying issue in [a separate answer](https://stackoverflow.com/a/79725940/15167500) instead.

### Important modifier

I fundamentally agree with [EdLucas's insights](https://stackoverflow.com/a/75666082/15167500); I'm just updating the content to reflect v4, released in January 2025.

From TailwindCSS v4, the position of the important modifier (`!`) has changed.

* [Using the important modifier](https://tailwindcss.com/docs/styling-with-utility-classes#using-the-important-modifier) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="
      min-w-[10rem] min-w-0!
      bg-red-500 bg-green-500!
    ">Example for TailwindCSS v4</div>

<!-- end snippet -->

Previously, it had to be placed before (`!min-w-0`), but from v4 onwards, it should be placed after (`min-w-0!`) - just like in native CSS, where `!important` comes after the rule.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="
      min-w-[10rem] !min-w-0
      bg-red-500 !bg-green-500
    ">Example for TailwindCSS v3</div>

<!-- end snippet -->

### CSS Specificity

If you want to achieve this without using !important, you simply need to define a stronger rule that takes precedence over the original one (`min-w-[10rem]`), regardless of order. This can only be done by referencing the element itself through class names.

* [`&` nesting selector](https://developer.mozilla.org/en-US/docs/Web/CSS/Nesting_selector) - MDN Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="
      min-w-[10rem] min-w-0
      bg-red-500 bg-green-500
    ">Example with same specificity</div>

    <div class="
      min-w-[10rem] [&]:min-w-0
      bg-red-500 [&]:bg-green-500
    ">Example with stronger specificity by [&]: variant</div>

    <div class="
      min-w-[10rem] [&]:min-w-0
      bg-red-500 [&&]:bg-blue-500 [&]:bg-green-500
    ">Example with stronger specificity by [&&]: variant</div>

    <div class="
      min-w-[10rem] [&]:min-w-0
      bg-red-500 [&&]:bg-blue-500 [&]:bg-green-500 [&&&]:bg-yellow-500
    ">And the & symbols can be nested indefinitely.</div>


<!-- end snippet -->

If writing `[&]` feels ugly to you, you can create your own variant, for example in v4:

* [Adding custom variants](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-variants) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant should [&];
    </style>

    <div class="
      min-w-[10rem] min-w-0
      bg-red-500 bg-green-500
    ">Example with same specificity</div>

    <div class="
      min-w-[10rem] should:min-w-0
      bg-red-500 should:bg-green-500
    ">Example with stronger specificity by should: variant</div>

    <div class="
      min-w-[10rem] should:min-w-0
      bg-red-500 should:should:bg-blue-500 should:bg-green-500
    ">Example with stronger specificity by should:should: variant</div>

    <div class="
      min-w-[10rem] should:min-w-0
      bg-red-500 should:should:bg-blue-500 should:bg-green-500 should:should:should:bg-yellow-500
    ">And the & symbols can be nested indefinitely.</div>

<!-- end snippet -->

## Answer 2 of 2

- Answer ID: 79725940
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75664539/tailwind-css-class-precedence-is-not-respected/79725940#79725940
- Question author: Michael Seltenreich

### Answer Markdown

To better answer the question, I'll start with a visual example, which I can then build on to visually explain the reasoning behind it. The main focus of the answer is to address the question: "_Why doesn't the last added class override the previous property?_"

> For example, when using TailwindCSS, I noticed that one color class could override another, and in that case, the last added class took effect.
> 
> <!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->
> 
> <!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="bg-orange-500 bg-sky-500">
      sky is stronger 
    </div> <!-- end snippet -->
> 
> But if I add them in the opposite order, it doesn't work.
> 
> <!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->
> 
> <!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="bg-sky-500 bg-orange-500">
      why isn't orange stronger?
    </div> <!-- end snippet -->
> 
> Why doesn't it work?

### Reflection on the viability of the proposed concept, if it were to exist

What you described in your question would seem logical at first, but native CSS behavior completely rules it out. The order of `<div>` elements or how classes are added to a component doesn't matter.

First, because CSS specificity is calculated very differently for each class.
Second, **because it's not logical to declare the _same property twice_ within a _single_ component**.

### Why?

Because class specificity doesn't depend on their order. Each class has its own strength. The TailwindCSS utilities you're using all have the same specificity level, so whether you can override one with another is often just a matter of luck.

### Fundamentally shouldn't be considered standard practice

Many developers make this mistake when writing dynamic components - they pass an external class list into the class attribute but also define default values inside the component, like this (which is not a best practice and should be avoided) in `example.vue`:

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: true -->

<!-- language: lang-js -->

    function Box({ className = '', children }) {
      return (<div className={`bg-orange-500 ${className}`}>{children}</div>);
    }

    function App() {
      return (
        <div>
          <Box>*orange* is default</Box>
          <Box className="bg-sky-500">*sky* is stronger</Box>
          <Box className="bg-green-500">why isn't *green* stronger?</Box>
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root')).render(<App />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div id="root"></div>

<!-- end snippet -->

This fundamentally shouldn't be considered standard practice. If you study how native CSS specificity works, you'll realize that if it ever worked before, it was only due to a lucky coincidence. The order of classes will never be a determining factor.

What primarily has an impact is CSS layers. From weakest to strongest, the default order in Tailwind is: `theme, base, components, utilities`. Every utility - like `bg-sky-500` and `bg-orange-100` - ends up in the `utilities` layer, which is the strongest layer. However, they all share the same specificity.

From this point on, any perceived "overwriting" is determined solely by the order of declaration:

```css
.bg-sky-500 {
  background-color: var(--color-sky-500);
}
.bg-orange-100 {
  background-color: var(--color-orange-100);
}
```

In this case, `bg-orange-100` is stronger than `bg-sky-500`.

```css
.bg-orange-100 {
  background-color: var(--color-orange-100);
}
.bg-sky-500 {
  background-color: var(--color-sky-500);
}
```

In this case, the opposite is true.

**Conclusion: don't rely on order. Find a more robust solution.**

For example, with predefined styles that consistently enforce the available styles and provide better version control:

* [Overwrite Tailwind classes](https://discord.com/channels/486935104384532500/1390678392910909510/1390683307855052831) - here Robin from Tailwind Labs not only presents the solution to the problem, but also introduces a more thoughtful development pattern, framed through the description of a fictional development mistake
* Quote, in case you cannot access the content of the previous link for some reason:
  * [Quote - Overwrite Tailwind classes (part 1)](https://www.reddit.com/r/vuejs/comments/1ltocb5/comment/n1ry1rq)
  * [Quote - Overwrite Tailwind classes (part 2)](https://www.reddit.com/r/vuejs/comments/1ltocb5/comment/n1rygsf)

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: true -->

<!-- language: lang-js -->

    function Box({ variant = 'orange', className = '', children }) {
      const styles = {
        orange: 'bg-orange-500 text-white',
        sky: 'bg-sky-500 text-white',
        green: 'bg-green-500 text-white',
      };
      
      // Only accept layout-specific classes in className
      // Colors and styles are handled through enum variants
      return (
        <div className={`${styles[variant]} p-4 rounded-lg ${className}`}>
          {children}
        </div>
      );
    }

    function App() {
      return (
        <div>
          <Box>*orange* is default style</Box>
          <Box variant="sky">*sky* variant is requested</Box>
          <Box variant="green">*green* variant is requested</Box>
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root')).render(<App />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div id="root"></div>

<!-- end snippet -->

Instead of relying on a JS framework, you can use an arbitrary variant (a feature available since TailwindCSS v3.1). This allows you to specify arbitrarily when a given class should become active; for example, you can rely on data attributes or the presence of other classes:

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: true -->

<!-- language: lang-js -->

    function Box({ variant = 'orange', className = '', children }) {
      return (
        <div
          data-theme={variant}
          className={`
            data-[theme=orange]:bg-orange-500
            data-[theme=sky]:bg-sky-500
            data-[theme=green]:bg-green-500
            text-white p-4 rounded-lg
            ${className}
          `}
        >
          {children}
        </div>
      );
    }

    function App() {
      return (
        <div>
          <Box>*orange* is default style</Box>
          <Box variant="sky">*sky* variant is requested</Box>
          <Box variant="green">*green* variant is requested</Box>
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root')).render(<App />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div id="root"></div>

<!-- end snippet -->


### Other solutions if we still need to override

##### Arbitrary variant

Since TailwindCSS v3.1, we can apply classes using any CSS selector-based condition. For example, when the .large class is present, the appropriate variant would be `[&:where(.large)]:`. But you can also target data attributes via `data-*:` variant, which is a much more refined approach in CSS:

* [Data attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/How_to/Use_data_attributes)

But with `@custom-variant`, you can shorten complex `data-*` syntaxes. In the example below, I applied three conditions:
* a custom checked variant,
* and the values of two data attributes named theme and size:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant data-checked (&[data-ui~="checked"]);
    </style>

    <div
      data-ui="checked active"
      data-size="large"
      data-theme="sky"
      class="
        data-[theme=orange]:bg-orange-500 data-[theme=sky]:bg-sky-500 data-[theme=green]:bg-green-500
        data-[size=normal]:p-4 data-[size=large]:p-8
        text-white rounded-lg
        data-checked:underline
      "
    >
      Hello World
    </div>

<!-- end snippet -->

##### Tailwind Merge

An alternative solution like this is Tailwind Merge. It doesn't solve the specificity issue directly but instead wraps your class declarations inside a JavaScript function.

Through this function, it can determine which class names to keep from the input and which to discard. This way, it can recognize declarations originating from the same utility - such as two background color classes - and retain only the last one, as if you had written just that one to begin with.

* [Why doesn't dynamic Tailwind class override static class in my element?](https://stackoverflow.com/a/79605308/15167500)
* https://github.com/dcastil/tailwind-merge

```js
import { twMerge } from 'tailwind-merge'

twMerge('bg-orange-100 bg-sky-500')
// -> bg-sky-500
import { twMerge } from 'tailwind-merge'

const className = 'bg-sky-500'
twMerge('bg-orange-100', className)
// -> bg-sky-500
```

##### Important modifier

Which I personally don't prefer - is using `!important`. If you only need to override styles occasionally, it's a quick fix: `bg-orange-100 bg-sky-500!`

Of course, for components, this approach is generally not ideal.

##### Stronger specificity by arbitrary variant

There's also another override method similar to `!important`, which is interesting - but I wouldn't recommend it either:
* [Tailwind CSS, class precedence is not respected](https://stackoverflow.com/a/79641701/15167500) (Not recommended, especially not in a production project - it's just amazing to see how CSS specificity can be manipulated.)

`[&]:`, `[&&]:`, ... - an infinitely repeatable series. The more `&` symbols you use, the stronger the CSS specificity becomes. As an inline solution, it might even be slightly better than `!important`, but it generally feels unnecessary. If you're considering using this, there's almost certainly a better alternative available.
