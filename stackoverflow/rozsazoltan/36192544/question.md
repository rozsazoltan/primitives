# Stack Overflow Question 36192544

- Question ID: 36192544
- Title: Odometer set duration via JavaScript
- URL: https://stackoverflow.com/questions/36192544/odometer-set-duration-via-javascript
- Question author: Yudi Chang
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using [odometer.js](http://github.hubspot.com/odometer). Is there a way to set the duration of odometer.js via JavaScript (for example, the odometer runs from value 0 to 47 and takes 10 seconds to finish)? I found the [issue #91 (github.com)](https://github.com/HubSpot/odometer/issues/91), and someone said that I need to change it at two places: one of them is CSS (for me, the CSS one is working). The CSS looks like this:

```css
.odometer.odometer-animating-up, .odometer.odometer-animating-down.odometer-animating .odometer-ribbon-inner {
  -webkit-transition-duration: 10s !important;
  -moz-transition-duration: 10s !important;
  -ms-transition-duration: 10s !important;
  -o-transition-duration: 10s !important;
  transition-duration: 10s !important;
}
```

However in my case, I want to set it using JavaScript and CSS. I tried using jQuery like this:

```js
$(element).css('transitionDelay' : duration+'s') 
```

It's not working. Using the one from the docs didn't do anything either:

```js
window.odometerOptions = {
  auto: false,             // Don't automatically initialize everything with class 'odometer'
  selector: '.my-numbers', // Change the selector used to automatically find things to be animated
  format: '(,ddd).dd',     // Change how digit groups are formatted, and how many digits are shown after the decimal point
  duration: 3000,          // Change how long the javascript expects the CSS animation to take
  theme: 'car',            // Specify the theme (if you have more than one theme css file on the page)
  animation: 'count'       // Count is a simpler animation method which just increments the value, use it when you're looking for something more subtle.
};
```

### Update

[Fiddle Example](http://jsfiddle.net/mtamwd6w/) - Note that I still use CSS to control the duration.
