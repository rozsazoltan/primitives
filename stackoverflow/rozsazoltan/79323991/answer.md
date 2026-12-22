# Stack Overflow Question 79323991 — Answers

- Question ID: 79323991
- Question title: How is it possible to specify a safelist in TailwindCSS v4? Is it possible to list patterns and variants instead of full class names?
- Question URL: https://stackoverflow.com/questions/79323991/how-is-it-possible-to-specify-a-safelist-in-tailwindcss-v4-is-it-possible-to-li
- Question author: radzi0_0
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79406229
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79323991/how-is-it-possible-to-specify-a-safelist-in-tailwindcss-v4-is-it-possible-to-li/79406229#79406229
- Question author: radzi0_0

### Answer Markdown

**TLDR**: _The v3 safelist mentioned in the question can be written as follows starting from v4.1._

Values can be written comma-separated within curly braces. In v3, `grid-cols` ranged from 1 to 12; from v4 onwards, it goes up to infinity. Including an infinite number of values in the compiled CSS would be madness, as it would drastically increase the size of the compiled CSS; so from 1 to 12, it would look like this:

```css
@source inline('{sm:,md:,lg:,xl:,}grid-cols-{1,2,3,4,5,6,7,8,9,10,11,12}');
```

* [Test yourself in TailwindCSS Playground with Generated CSS](https://play.tailwindcss.com/YpnFyOvLyv?file=css)

**Note**: _Since there are variants, a comma indicates that we also want the `plain` class name version. So, request `grid-cols-{1..12}` even without a variant. If we don't add a comma after `sm, md, lg, or xl`, then the `plain` version won't be included in the compiled CSS, only the `sm, md, lg, and xl` variants will be._

A new syntax has been introduced that makes it easy to list numbers. This uses another pair of curly braces, where you specify the start and end points, and as a third value, the step size. For example, `{100..900..50}` means that you want every number from 100 to 900 in steps of 50; i.e., `100, 150, 200... 850, 900`.

```css
@source inline('{sm:,md:,lg:,xl:,}grid-cols-{{1..12..1}}');
```

* [Test yourself in TailwindCSS Playground with Generated CSS](https://play.tailwindcss.com/GWt9Y7FKUE?file=css)

When requesting a range, if the third value is omitted, the list is automatically interpreted with a step of 1; so this is also sufficient:

```css
@source inline('{sm:,md:,lg:,xl:,}grid-cols-{{1..12}}');
```

* [Test yourself in TailwindCSS Playground with Generated CSS](https://play.tailwindcss.com/1I9QcioQoh?file=css)

This can actually be made more complex, since I can request fixed numbers as well as different ranges. For example, I can request the value 1 explicitly, and then ask for values from 10 to 90 in steps of 5, and so on:

```css
@source inline('{sm:,md:,lg:,xl:,}grid-cols-{1,{10..90..5}}');
```

* [Test yourself in TailwindCSS Playground with Generated CSS](https://play.tailwindcss.com/xkNeWcY2nV?file=css)

### From TailwindCSS v4.1.0 onwards

With this feature, now have the ability to include critically important classes in the compiled CSS using a syntax similar to the `safelist` property from v3.

* [`tailwindlabs/tailwindcss` PR #17147:<br>\_Add `@source inline(…)`<br>\_and `@source not inline(…)`](https://github.com/tailwindlabs/tailwindcss/pull/17147) - GitHub
* [Safelisting specific utilities by `@source inline()`](https://tailwindcss.com/docs/detecting-classes-in-source-files#safelisting-specific-utilities) - TailwindCSS **v4** Docs
* [Safelisting classes by `safelist` property](https://v3.tailwindcss.com/docs/content-configuration#safelisting-classes) - TailwindCSS **v3** Docs
* [Extra description from #15291: Safelist in TailwindCSS v4](https://github.com/tailwindlabs/tailwindcss/discussions/15291#discussioncomment-12875846) - GitHub

#### How to can use

With `@source`, can provide file paths by default; specifying files where TailwindCSS classes are used. This instructs TailwindCSS to scan those files, collect all the class names have used, and include them in the compiled CSS.

With `@source inline`, instead of specifying a file path, can directly pass in specific class names. It's as if had used them in a file, but even without actual usage, request that they be included in the compiled CSS. For the class names provided here, a special syntax is available—already familiar from v3—that allows us to list variants and specify variable parts of the class names.

Here's an example from the PR to illustrate the inline syntax:

```css
@source inline('underline');
```

* [Test yourself in TailwindCSS Playground with Generated CSS](https://play.tailwindcss.com/jzUwOzl2Dt?file=css)

For more complex syntax:

```css
@source inline('{hover:,}bg-red-{50,{100..900..100},950}');
```

* [Test yourself in TailwindCSS Playground with Generated CSS](https://play.tailwindcss.com/jzUwOzl2Dt?file=css)

In this example, request both the `plain` class names and the `hover:` variant versions. Also ask for the `bg-red` colors: 50, followed by every 100-level value from 100 to 900, and finally 950.

Each class name must be passed through a separate `@source inline`. So, for example, as mentioned earlier, the `underline` and `bg-red` class names should be declared as two separate `@source inline` statements to ensure they are included in the compiled CSS, regardless of whether they are actually used anywhere.

For example, you can also generate the `pt-`, `pb-`, `pl-`, `pr-`, `px-`, and `py-` classes with a single `@source inline` declaration in a similar way from 1 to 10 (stepping by 1 when the third value is omitted):

```css
@source inline("p{x,y,t,b,l,r}-{1..10}");
```

* [Test yourself in TailwindCSS Playground with Generated CSS](https://play.tailwindcss.com/De7P2aY2RK?file=css)

**Note**: _Here, I didn't add a **comma** at the end of the `x,y,...,l,r` list; but if I did, it would also generate the `p-1`, `p-2` classes._

But we can make this even more complex by declaring `margin` and `padding` together:

```css
@source inline("{m,p}{x,y,t,b,l,r}-{1..10}");
```

* [Test yourself in TailwindCSS Playground with Generated CSS](https://play.tailwindcss.com/SDKwGi5qMa?file=css)

**Note**: _You can see that I didn't add a **comma** at the end of the `m,p` list to avoid declaring meaningless plain `x-1`, `y-2`, ... classes._

#### Use carefully

I'd like to point out that excessive use of the `safelist` is not a good idea. Handle the `safelist` with great care and only use it in absolutely necessary cases in order to reduce the size of your compiled CSS. A bloated compiled CSS will worsen the loading experience and demand more data usage from every visitor.

<hr><br>

### Until TailwindCSS v4.0.17

> Safelists and blocklists — can't force Tailwind to generate certain classes or prevent it from generating other classes yet.

Source: [Open-sourcing our progress on Tailwind CSS v4.0](https://tailwindcss.com/blog/tailwindcss-v4-alpha#roadmap-to-v4-0)

<hr>

As of version 4.0, there is no built-in option for using the safelist feature available in v3. However, as others have suggested, if you can reference the required class names in some form, TailwindCSS will include them in the build.

* [`tailwindlabs/tailwindcss` #14462: \[v4\] Safelist?](https://github.com/tailwindlabs/tailwindcss/discussions/14462)
* [`tailwindlabs/tailwindcss` #15291: Safelist in v4](https://github.com/tailwindlabs/tailwindcss/discussions/15291)
* [`tailwindlabs/tailwindcss` #16071: Safelist alternative](https://github.com/tailwindlabs/tailwindcss/discussions/16071)
* [`tailwindlabs/tailwindcss` #16159: v4 not compiling with dynamic values in class name](https://github.com/tailwindlabs/tailwindcss/discussions/16159)

Related error message:
* ["**`@source` paths must be quoted"** is the error message I get when I try to use `@source inline` safelist](https://stackoverflow.com/q/79777934/15167500) - StackOverflow

## Answer 2 of 2

- Answer ID: 79478878
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79323991/how-is-it-possible-to-specify-a-safelist-in-tailwindcss-v4-is-it-possible-to-li/79478878#79478878
- Question author: radzi0_0

### Answer Markdown

For Tailwind CSS v4.1+, I recommend you use [Use `@source inline(..)`](https://stackoverflow.com/a/79406229) in my other answer.

---

Original answer:

> By default only used CSS variables will be generated in the final CSS output. If you want to always generate all CSS variables, you can use the theme option: `static`
> ```css
> @import "tailwindcss";
> @theme static {
>   --color-primary: var(--color-red-500);
>   --color-secondary: var(--color-blue-500);
> }
> ```

* [Generating all CSS variables](https://tailwindcss.com/docs/theme#generating-all-css-variables) - TailwindCSS v4 Docs

But unfortunately, with this setting, only individual parameters can be statically defined. It's a much more limited option compared to the v3 safelist.
