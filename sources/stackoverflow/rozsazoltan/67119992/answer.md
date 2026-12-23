# Stack Overflow Question 67119992 — Answers

- Question ID: 67119992
- Question title: How to access all the direct children of a div in Tailwind CSS?
- Question URL: https://stackoverflow.com/questions/67119992/how-to-access-all-the-direct-children-of-a-div-in-tailwind-css
- Question author: Manoj Singh
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79578850
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/67119992/how-to-access-all-the-direct-children-of-a-div-in-tailwind-css/79578850#79578850
- Question author: Manoj Singh

### Answer Markdown

### TailwindCSS v4

[WillemMulder's answer](https://stackoverflow.com/a/71795600/15167500) was written for TailwindCSS v3. In v4, you can apply his variants using `@custom-variant` as follows:

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [Adding custom variants](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-variants) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant child (& > *);
    /* @custom-variant child-hover (& > *:hover); */ /* use child:hover: instead of this */
    </style>

    <div class="
      child:mt-3 child:cursor-pointer
      child:odd:bg-yellow-100 child:even:bg-green-200
      
      child:hover:bg-blue-300 child:hover:font-bold
    ">
      <p>Child</p>
      <div>Another element with padding applied.</div>
      <div>Another element with padding applied.</div>
    </div>

<!-- end snippet -->

**Note**: _By the way, v4 already handles variant grouping perfectly, so `child-hover` isn't really necessary anymore, since `child:hover:` means the same thing._

### TailwindCSS v3

In the absence of a code snippet, I'll also leave an example for v3.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      plugins: [
        function ({ addVariant }) {
          addVariant('child', '& > *');
          // addVariant('child-hover', '& > *:hover'); // use hover:child: instead of this
        }
      ],
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="
      child:mt-3 child:cursor-pointer
      odd:child:bg-yellow-100 even:child:bg-green-200
      
      hover:child:bg-blue-300 hover:child:font-bold
    ">
      <p>Child</p>
      <div>Another element with padding applied.</div>
      <div>Another element with padding applied.</div>
    </div>

<!-- end snippet -->

**Note**: _Actually, there's no real need for `child-hover` here either, since `hover:child:` means the same thing. However, the variants still need to be written in reverse order to work correctly, so it's not `child:odd:` (as from v4) but `odd:child:` (in v3)._

## Answer 2 of 2

- Answer ID: 79426418
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/67119992/how-to-access-all-the-direct-children-of-a-div-in-tailwind-css/79426418#79426418
- Question author: Manoj Singh

### Answer Markdown

### TailwindCSS v3 and v4: inline arbitrary variants

As mentioned earlier, you can reference any child element using [arbitrary variants](https://tailwindcss.com/docs/adding-custom-styles#arbitrary-variants):

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <div class="[&>*]:p-4 [&>*]:bg-blue-200">
      <p>This paragraph will have padding applied to it.</p>
      <div>Another element with padding applied.</div>
    </div>

    <div class="[&>p]:mt-3 [&>p]:bg-yellow-200">
      <p>This paragraph will have no top margin.</p>
      <p>This one too.</p>
    </div>

<!-- end snippet -->

### From TailwindCSS v4: Declare Custom Variants

In TailwindCSS v4, with the CSS-first configuration, you can declare custom variants with a unique name using the [`@custom-variants`](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) directive:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    body > div {
      margin-bottom: 10px;
      border-bottom: 5px solid #000;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant sub (& > *);

    @custom-variant sub-div (& > div);
    @custom-variant sub-para (& > p);
    </style>

    <div class="sub:mt-3 sub:bg-yellow-100">
      <p>Example for "sub:"</p>
      <div>Another element with padding applied.</div>
      <div>Another element with padding applied.</div>
    </div>

    <div class="sub-div:mt-3 sub-div:bg-yellow-200">
      <p>Example for "sub-div:" not working on para</p>
      <div>Example for "sub-div:"</div>
      <div>Another element with padding applied.</div>
    </div>

    <div class="sub-para:mt-3 sub-para:bg-yellow-300">
      <p>Example for "sub-para:"</p>
      <div>Example for "sub-para:" not working on div</div>
    </div>

<!-- end snippet -->

Useful `sub` custom variants that you can inject into your project:

```css
/* Targets all immediate child elements of the current element */
@custom-variant sub (& > *);

/* Targets all immediate <div> child elements of the current element */
@custom-variant sub-div (& > div);
/* Targets all immediate <p> child elements of the current element */
@custom-variant sub-para (& > p);
/* Targets all immediate <li> child elements of the current element */
@custom-variant sub-li (& > li);
/* Targets all immediate <tr> child elements of the current element */
@custom-variant sub-tr (& > tr);
/* Targets all immediate <td> child elements of the current element */
@custom-variant sub-td (& > td);
```

### Combine Custom Variant with Other Variants

Can combinate with [`:first`, `:last`, `:odd`, and `:even`](https://tailwindcss.com/docs/hover-focus-and-other-states#first-last-odd-and-even), but the order is important. First, we define which children to target, and then we specify whether it's

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant sub (& > *);
    </style>

    <div class="sub:first:bg-yellow-100">
      <p>Only first sub with "sub:first:"</p>
      <div>Another element with padding applied.</div>
      <div>Another element with padding applied.</div>
    </div>

    <div class="sub:last:bg-yellow-200">
      <p>Another element with padding applied.</p>
      <div>Another element with padding applied.</div>
      <div>Only last sub with "sub:last:"</div>
    </div>

    <div class="sub:even:bg-yellow-300">
      <p>Another element with padding applied.</p>
      <div>Only even subs with "sub:even:"</div>
      <div>Another element with padding applied.</div>
    </div>

    <div class="sub:odd:bg-yellow-400">
      <p>Only odd subs with "sub:odd:"</p>
      <div>Another element with padding applied.</div>
      <div>Only odd subs with "sub:odd:"</div>
    </div>

<!-- end snippet -->

### Combine More Variants

The order is important. Interpreting from left to right, we move further inward into the child elements.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    body > div {
      margin-bottom: 10px;
      border-bottom: 5px solid #000;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant sub (& > *);

    @custom-variant sub-div (& > div);
    @custom-variant sub-para (& > p);
    </style>

    <div class="sub:mt-3 sub:sub:bg-yellow-100">
      <p>Another element with padding applied.</p>
      <div>
        <div>Div's first div child (selected by "sub:sub:")</div>
        <div>Div's second child (selected by "sub:sub:")</div>
        <div>Div's third child (selected by "sub:sub:")</div>
      </div>
      <div>Another element with padding applied.</div>
    </div>

    <div class="sub:mt-3 sub:sub-div:bg-yellow-100">
      <p>Another element with padding applied.</p>
      <div>
        <p>Div's first paragraph child (not selected)</p>
        <p>Div's second paragraph (not-selected)</p>
        <div>Div's first div child (selected by "sub:sub-div:")</div>
      </div>
      <div>Another element with padding applied.</div>
    </div>

    <div class="sub:mt-3 sub:sub-para:bg-yellow-100">
      <p>Another element with padding applied.</p>
      <div>
        <div>Div's first div child (not selected)</div>
        <p>Div's first paragraph (selected by "sub:sub-para:")</p>
        <div>Div's second div child (not selected)</div>
      </div>
      <p>Another element with padding applied.</p>
    </div>


<!-- end snippet -->

### Example: `table:` variants for `<table>`

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant table-head-tr (& > thead > tr);
    @custom-variant table-th (& > thead > tr > th);
    @custom-variant table-body-tr (& > tbody > tr);
    @custom-variant table-td (& > tbody > tr > td);

    @custom-variant table-head (& > thead);
    @custom-variant table-body (& > tbody);
    @custom-variant table-foot (& > tfoot);
    </style>

    <table class="
      table-head:border-2
      table-head:hover:border-4
      
      table-head-tr:bg-blue-300
      table-th:text-lg
      
      table-body-tr:odd:bg-yellow-100
      table-td:text-blue-500
      table-td:hover:font-bold
      
      table-foot:bg-blue-600 table-foot:border-t-4
      table-foot:hover:bg-blue-100
    ">
      <thead>
        <tr><th>First Col</th><th>Second Col</th><td>Not TH</td></tr>
      </thead>
      <!-- automatically browser move to tbody -->
      <tr><td>1.1</td><td>1.2</td><td>1.3</td></tr>
      <tr><td>2.1</td><td>2.2</td><td>2.3</td></tr>
      <tr><td>3.1</td><td>3.2</td><td>3.3</td></tr>
      <tfoot>
        <tr><th>First Foo</th><th>Second Foo</th><td>Not TH</td></tr>
      </tfoot>
    </table>

<!-- end snippet -->
