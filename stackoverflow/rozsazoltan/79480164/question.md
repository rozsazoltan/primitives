# Stack Overflow Question 79480164

- Question ID: 79480164
- Title: Hover state not working in my React app with TailwindCSS v4
- URL: https://stackoverflow.com/questions/79480164/hover-state-not-working-in-my-react-app-with-tailwindcss-v4
- Question author: Abdu Seid
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

```lang-js
import React from 'react';
import './index.css';

function App() {
  return (
    <div className="App">
      <h1 className="text-3xl font-bold underline">React App</h1>
      <button className="p-8 m-8 bg-amber-300 text-amber-50 hover:text-amber-950 hover:bg-black ">
        Add
      </button>
    </div>
  );
}

export default App;
```
```lang-css
// index.css 
@import "tailwindcss";
```

I tried to reinstall the tailwind css, I tried to create new property in theme as the official website recommended to do.
