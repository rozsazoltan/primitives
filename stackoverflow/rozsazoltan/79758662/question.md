# Stack Overflow Question 79758662

- Question ID: 79758662
- Title: TailwindCSS v4 utilities are too weak to override the styling of Ant Design v5 components
- URL: https://stackoverflow.com/questions/79758662/tailwindcss-v4-utilities-are-too-weak-to-override-the-styling-of-ant-design-v5-c
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In TailwindCSS v3, the overrides still worked well, but from TailwindCSS v4 onward, it simply doesn't work, and Ant Design v5 always ends up being stronger. It seems this has to do with layers. How can I override Ant Design v5 components using TailwindCSS utilities?

No matter how many TailwindCSS classes I add to Ant Design v5 components, they won't take effect. In DevTools, you can see that Ant Design v5's default CSS overrides the TailwindCSS classes. E.g.:

* https://ant.design/components/button

```js
import React from 'react';
import { Button, Flex } from 'antd';

const App: React.FC = () => (
  <Flex gap="small" wrap>
    <Button type="primary">Primary Button</Button>

    {/* Tailwind utility too weak, cannot applied */}
    <Button type="primary" className="bg-indigo-500 hover:bg-indigo-800">Default Button</Button>
  </Flex>
);

export default App;
```
