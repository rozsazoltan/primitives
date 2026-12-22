# Stack Overflow Question 79700038

- Question ID: 79700038
- Title: translate-y-full makes a slide up animation completely stop working?
- URL: https://stackoverflow.com/questions/79700038/translate-y-full-makes-a-slide-up-animation-completely-stop-working
- Question author: iforkpeopleshardwork
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm facing an issue where animations with `translateY()` refuse to trigger when the component has an initial state of `translate-y-full`.

Here's some example code:
```js
const { ref: refHeading, inView: inViewHeading } = useInView();
const { locale } = useLocale();

return (
  <>
    {/* contact */}
    <div ref={refHeading} id="contact" className="bg-bg w-full">
      <div className="p-page">
        <Text type="large" animate={inViewHeading} className="w-[60%]">{strings[locale]["contact_row_1"]}</Text>{" "}
        <Text type="large" animate={inViewHeading} className="w-[60%]">{strings[locale]["contact_row_2"]}</Text>{" "}
        <Text type="large" animate={inViewHeading} className="w-[60%] inline-block">{strings[locale]["contact_row_inline"]}</Text>
        {/* ... more code here */}
      </div>
    </div>
  </>
);
```

My `Text` component just renders a `<h1>` with a `<div>` around it with `overflow-hidden`:
```js
import PropTypes from "prop-types";

function Text({ children, type = "pg", className = "", link = false, animate = true, gradual = true,  ...props }) {
  // type accepts "large", "title", "pg", "sub"

  if (!children) {
    throw new Error("no children?");
  }

  let Component = "";
  let cn = className.trim();
  let animation = "";
  if (animate) {
    animation += gradual ? "animate-slide-up-gradual" : "animate-slide-up";
  } else {
    animation = "";
  }

  switch (type) {
    case "large":
      Component = "h1";
      cn += " tracking-all text-text text-large leading-none font-semibold";

      break;

    case "title":
      Component = "h2";
      cn += " tracking-all text-text text-title leading-none font-bold";

      break;

    case "pg":
      Component = "p";
      cn += " tracking-all text-text text-pg leading-tight font-medium";

      break;

    case "sub":
      Component = "span"
      cn += " tracking-all text-text text-sub leading-none font-semibold";
      animation += " inline-block";

      break;

    default:
      throw new Error("invalid text type");
  }

  if (link) {
    Component = "a";
    animation += " inline-block";
    console.log(cn)
  }

  return (
    <div className={`overflow-hidden ${cn.trim()}`}>
      <Component className={animation} {...props}>{children}</Component>
    </div>
  );
}
```

My CSS animations:
```css
.animate-slide-up {
  animation: slide-up 0.5s cubic-bezier(0.3, 0, 0.05, 1) 0.2s both;
}

.animate-slide-up-gradual {
  animation: slide-up 0.75s cubic-bezier(0.15, 0, 0.05, 1) 0.2s both;
}

@keyframes slide-up {
  from {
    transform: translateY(100%);
  }

  to {
    transform: translateY(0);
  }
}
```

At this point, the code works completely fine! Animations trigger, however the animations "flicker" for a bit when you first scroll down to the components.

I believe this is due to the components having `translateY(0)` by default, then after a while the animations are triggered, when at this point the `translateY(100%)` kicks in and it finally disappears.

I tried solving this through two methods:
- adding `!important` to the animate classes' transforms
- adding `translate-y-full` to the Text's Component component by default

However, both of these approaches resulted in text that was stuck hidden, and the animations wouldn't trigger at all:

![screenshot the animations wouldn't trigger at all][1]


  [1]: https://i.sstatic.net/bJAwsKUr.png

My questions are, why does this occur? And are there any more elegant solutions to prevent this animation "flicker"?
