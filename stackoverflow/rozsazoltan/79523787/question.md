# Stack Overflow Question 79523787

- Question ID: 79523787
- Title: DaisyUI themes are not working for Vite + React project
- URL: https://stackoverflow.com/questions/79523787/daisyui-themes-are-not-working-for-vite-react-project
- Question author: nidhishree rao
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've created a project using Vite + React, also installed latest version of TailwindCSS. But daisyui is not working, even if I apply themes it is not working.
output image is attached, whereas having only the text, but no themes are applied; [Output image][1]

**vite.config.js**
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss()
  ],
})
```

**index.css**
```css
@import "tailwindcss";
@plugin "daisyui" {
  themes: light --default, dark --prefersdark, cupcake;
}  
```

**App.jsx**
```js
function App() {
  return (
    <>
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
    </>
  )
}

export default App
``` 
    
How can I fix this, please help.


  [1]: https://i.sstatic.net/gUh1mrIz.png
