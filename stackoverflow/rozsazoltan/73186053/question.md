# Stack Overflow Question 73186053

- Question ID: 73186053
- Title: next js - the style of the tailwind class i get from API doesnt apply on my element
- URL: https://stackoverflow.com/questions/73186053/next-js-the-style-of-the-tailwind-class-i-get-from-api-doesnt-apply-on-my-elem
- Question author: Saman
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

i have a problem. I use an API to get a `bg tailwind` class and I use that to style an element. The class text will be added to the classlists of my element but the style of this class doesn't apply on my element.

**MyApp** component
```js
import "../index.css";
import Navigation from "../components/Navigation/Navigation";
import navItems from "../data/NavItems.json";

function MyApp({ Component, pageProps, datas }) {
  console.log(datas);
  return (
    <>
      <Navigation items={navItems} bg={datas[0]} />
      <Component {...pageProps} />
    </>
  );
}

MyApp.getInitialProps = async () => {
  const datas = await fetch(
    "https://*.co/rest/v1/colors?select=color",
    {
      headers: {
        apikey:"*",
        Authorization:
          "*",
      },
    }
  )
    .then((datas) => datas.json())
    .then((value) => value);

  return { datas };
};

export default MyApp;
```

I use the class in **navigation** component:
```js
import NavItems from "./NavItems";
import SearchBar from "./SearchBar";

const Navigation = ({ items, bg }) => {
  return (
    <nav className={`left-0 right-0 h-[80px] fixed shadow-[0px_4px_14px_rgba(0,0,0,0.08)] flex justify-between items-center p-[10px] ${bg.color}`}>
      <SearchBar />
      <NavItems items={items} />
    </nav>
  );
};

export default Navigation;
```

So do you have any idea about solving this problem? 

**Note**: the `bg colors` in this API are not something specific. These datas can be anything. So adding my `colors` to `tailwind.config.js` cant help.
