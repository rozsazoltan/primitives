# Stack Overflow Question 79807090

- Question ID: 79807090
- Title: Radix UI's global CSS cannot be overridden with TailwindCSS utilities - only with !important
- URL: https://stackoverflow.com/questions/79807090/radix-uis-global-css-cannot-be-overridden-with-tailwindcss-utilities-only-wit
- Question author: PerfDev.
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using ShadCN UI, **Radix UI** with TailwindCSS v4. I noticed that Tailwind classes don't work unless I add `!important`. For example:

```html
<section className="bg-gray-100 !px-15 !pt-15 !pb-20 rounded-[16px]">
  <Card className="bg-white !px-10 !py-[35px] shadow-xl border-0 rounded-[16px] max-w-[1280px] !mx-auto">
    <Tabs value={activeLocation} onValueChange={handleTabChange} className="w-full">
      <TabsList className="flex justify-start gap-2 !mb-8 bg-transparent !p-0">
        {locations.map((location) => (
          <TabsTrigger
            key={location.id}
            value={location.value}
            className="w-fit min-w-[60px] sm:min-w-[89px] h-[38px] !px-3 !py-1.5 sm:!px-5 sm:!py-2 gap-2.5 rounded-4xl text-xs sm:text-sm font-semibold transition-colors data-[state=active]:!bg-primary data-[state=active]:!text-primary-foreground data-[state=active]:shadow-sm data-[state=inactive]:!bg-white data-[state=inactive]:!text-black hover:data-[state=inactive]:bg-gray-50"
          >
            {location.name}
          </TabsTrigger>
        ))}
      </TabsList>

      <Separator className="!mt-2 !mb-6" />
    </Tabs>
  </Card>
</section>
```

The code relies heavily on `!important`. If I remove it, the app breaks completely.

How can I combine Radix UI and TailwindCSS v4 so that TailwindCSS utilities always override Radix component styles, but Radix UI component styles remain stronger than the default base styles (base < Radix < TailwindCSS)?

Here's my **global.css**:
```
@import "@radix-ui/themes/styles.css";
@import "tailwindcss";

@custom-variant dark (&:is(.dark *));

@plugin "tailwindcss-animate";

html,
body {
  max-width: 100vw;
  overflow-x: hidden;
  font-family: "Lato", sans-serif !important;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Override component library fonts */
[data-radix-collection-item],
[data-radix-scroll-area-viewport],
[data-radix-select-content],
[data-radix-select-item],
[data-radix-select-trigger],
.radix-themes,
.radix-themes *,
button,
input,
select,
textarea,
h1,
h2,
h3,
h4,
h5,
h6,
p,
span,
div {
  font-family: "Lato", sans-serif !important;
}

* {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
  font-family: "Lato", sans-serif !important;
}

a {
  color: inherit;
  text-decoration: none;
}

@media (prefers-color-scheme: dark) {
  html {
    color-scheme: dark;
  }
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
    font-family: "Lato", sans-serif;
  }
}
```
