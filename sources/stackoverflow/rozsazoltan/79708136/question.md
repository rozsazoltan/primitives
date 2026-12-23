# Stack Overflow Question 79708136

- Question ID: 79708136
- Title: How to define custom colours in DaisyUI that integrate with themes?
- URL: https://stackoverflow.com/questions/79708136/how-to-define-custom-colours-in-daisyui-that-integrate-with-themes
- Question author: JohnT
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am writing a card game based webapp with DaisyUI. I have an element which is a button that lets you cycle through suits:

[![A picture of a black club and a red diamond](https://i.sstatic.net/jSgQrrFd.png)](https://i.sstatic.net/jSgQrrFd.png)

Depending on the suit, the element can be either red or black. How can I make it so that the red is a colour that I can configure based on the theme (e.g. make it less saturated in the dark theme) without using primary/secondary/accent whose actual colour may not be red depending on the theme.

I tried to add a custom colour red to my custom theme but it did not recognize it as a class `text-red`:

```css
@plugin "./daisy/daisyui-theme.js" {
  name: "mytheme";
  default: true;
  prefersdark: false;
  color-scheme: light;

  /* ... */

  --color-red: #ff3434;

  /* ... /*
}
```
