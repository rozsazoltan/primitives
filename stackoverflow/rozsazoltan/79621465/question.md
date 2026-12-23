# Stack Overflow Question 79621465

- Question ID: 79621465
- Title: How to use new `@container` in TailwindCSS v4 instead of `theme.container` JS-based property?
- URL: https://stackoverflow.com/questions/79621465/how-to-use-new-container-in-tailwindcss-v4-instead-of-theme-container-js-ba
- Question author: Бекжан Рыспеков
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Basically, I want to put `@container` class in my div. I wanted to make it `center: true` and with breakpoints as it was in TailwindCSS v3 e.g.:

**tailwind.config.js**
```
export default {
  theme: {
  	container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
      },
      screens: {
        '2xl': '1400px'
      }
    },
  },
}
```

but now it's changed I'm trying this:
```css
@theme {
  --breakpoint-default: initial;
  --breakpoint-tablet: 40rem;
  --breakpoint-laptop: 64rem;
  --breakpoint-desktop: 80rem;
}
```

```js
const Header = () => {
  return (
    <div className="@container/Header">
      <div className="flex w-full justify-between items-center blur-filter-sm bg-0.500">
        <div className="title font-bold">Sensei</div>
        <div className="etc">
          <Button className="rounded-full">Contact</Button>
        </div>
      </div>
    </div>
  );
};
```

However, this doesn't work as it had been working and I don't know what to do.

I've read new docs but they are not clear for me. I was expecting it to behave as a container (put center, paddings, etc.) but it doesn't work.

Here is the header, but it should be with paddings:
![here is the header, but it should be with paddings](https://i.sstatic.net/WxztSViw.png)
