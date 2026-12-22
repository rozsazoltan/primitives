# Stack Overflow Question 79758662 — Answers

- Question ID: 79758662
- Question title: TailwindCSS v4 utilities are too weak to override the styling of Ant Design v5 components
- Question URL: https://stackoverflow.com/questions/79758662/tailwindcss-v4-utilities-are-too-weak-to-override-the-styling-of-ant-design-v5-c
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79758663
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79758662/tailwindcss-v4-utilities-are-too-weak-to-override-the-styling-of-ant-design-v5-c/79758663#79758663
- Question author: rozsazoltan

### Answer Markdown

Your problem is caused by the fact that TailwindCSS uses layers, while the antd package does not. Unlayered styles (like those from antd) are stronger than any layered styles.

* [From v4 the style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/q/79441698/15167500) (example for unlayered style)

I think a more refined solution than using `!important` is to handle this by placing all antd styles into a layer. Then, you need to set the priority between layers so that TailwindCSS utilities are stronger than antd, but TailwindCSS's preflight (reset CSS) is weaker than antd.

* https://tailwindcss.com/docs/preflight#overview
* https://ant.design/docs/react/compatible-style#layer
* [How can I insert a custom layer between TailwindCSS's default base, components and utilities layers?](https://stackoverflow.com/a/79714576/15167500)

Your main CSS file use this instead of `@import "tailwindcss";`:
```css
@layer theme, base, antd, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

And should use StyleProvider:
```jsx
import { StyleProvider } from '@ant-design/cssinjs';
import { ConfigProvider } from 'antd';

export default () => (
  <StyleProvider layer>
    <ConfigProvider>
      <MyApp />
    </ConfigProvider>
  </StyleProvider>
);
```
