# Stack Overflow Question 79292336

- Question ID: 79292336
- Title: How to declare your own classes similar to `bg-colorname` as a `custom-*` utility, which can accept nested colors from the Tailwind color palette
- URL: https://stackoverflow.com/questions/79292336/how-to-declare-your-own-classes-similar-to-bg-colorname-as-a-custom-utilit
- Question author: AnJ
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to write a custom class (utility), that would apply set of styles, but I want to be able to use it together with a color for the theme. It will probably easier to explain it by example. 

So for example if we want to set background to a certain color we would add class like this:
```html
<div class="bg-red">
```

And instead of background I would like to have my own `custom` class, that would apply new set of styles, but which I can still use together with a color:
```html
<div class="custom-red">
```

So I started experimenting with Tailwind v3 plugins and components. I wrote plugin like this:
```js
function ({ matchComponents, theme }) {
  const getStyles = (color) => {
    return {
      position: 'relative',
      '&::before': {
        backgroundColor: color
        // ...
      }
    };
  };

  matchComponents({
    testbg: (value) => getStyles(value)
  }, {
    values: theme('colors')
  });
}
```

And it almost worked. I mean it is working for simple color like `red`. But my color pallet is more complex and **nested**.
```js
theme: {
   colors: {
      primary: {
         DEFAULT: '#....'
         5: '#....'
         10: '#....'
         50: '#....'
      },
      secondary: {
         5: '#....'
         10: '#....'
      },
      red: '#....'
   }
}
```

And sadly it didn't generate all color possibilities. It just took the "shallow" keys of the colors and generated classes like `custom-primary`, `custom-secondary`, `custom-red`. But there is no `custom-primary-5` for example.

So is there a straightforward way of doing it? I guess I could manually parse colors from theme and recursively go through the object and create separate component for each. But this seems like a completely weird thing to do, as the stuff I'm trying to do seems like a really basic use case for a tool like Tailwind. 
