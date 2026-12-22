# Stack Overflow Question 71621333 — Answers

- Question ID: 71621333
- Question title: Generating TailwindCSS JS-based safelist with function?
- Question URL: https://stackoverflow.com/questions/71621333/generating-tailwindcss-js-based-safelist-with-function
- Question author: christian
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79839736
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71621333/generating-tailwindcss-js-based-safelist-with-function/79839736#79839736
- Question author: christian

### Answer Markdown

**Warning**: Do not use an excessive number of safelist classes, as it drastically increases the size of the generated CSS, often including classes of which 90% will never be used. Typically, this feature is mistakenly used for some dynamic component, but the underlying concept is flawed - see more details below.

* [How do you reference dynamic classes/utilities using a JS variable and pass them through in the class attribute inline in HTML?](https://stackoverflow.com/q/79769249/15167500)

### TailwindCSS v4

Starting from TailwindCSS v4, the JS-based configuration has been replaced with a CSS-first configuration. This means **there is no way to use the JS function** mentioned in the question for the safelist.

Safelist entries can be added using the `@source inline` directive, and there are relevant questions covering the full behavior.

* [How is it possible to specify a safelist in TailwindCSS v4? Is it possible to list patterns and variants instead of full class names?](https://stackoverflow.com/a/79406229/15167500)
* ["`@source` paths must be quoted" is the error message I get when I try to use `@source inline` safelist](https://stackoverflow.com/q/79777934/15167500)

The new syntax allows the use of sequence expressions, which let you declare multiple classes from a start to an end value with a step. You can even make these available for multiple variants. However, only use this approach if there's no other option, because, as in the example, `0..100..5` generates a total of 50 different classes, of which you'll likely use only a few.

```css
@source inline('opacity-{0..100..5}');
```

* [Check yourself `Generated CSS` tab](https://play.tailwindcss.com/X5SCD0SoaC?file=css)

You can extend these to multiple variants, but each variant will multiply the number of generated classes and increase the size of the compiled CSS file.

```css
@source inline('{xs:,sm:,md:,lg:,xl:,2xl:,}opacity-{0..100..5}');
```

* [Check yourself `Generated CSS` tab](https://play.tailwindcss.com/2ce7a8xetv?file=css)

But instead of using a safelist, you should follow the first approach for dynamic classes/utilities usage, where CSS variables introduce dynamism alongside the static class names. See:

<!-- begin snippet: js hide: false console: true babel: true babelPresetReact: true babelPresetTS: true -->

<!-- language: lang-js -->

    function App() {
      const marginValue = 2
      const opacityValue = 30;

      return (
        <div
          className="opacity-(--current-opacity) m-(--current-margin) size-32 bg-amber-300"
          style={{
            "--current-margin": `calc(var(--spacing) * ${marginValue})`,
            "--current-opacity": `${opacityValue}%`,
          }}
        >
          Hello World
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
