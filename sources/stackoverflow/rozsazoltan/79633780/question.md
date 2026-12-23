# Stack Overflow Question 79633780

- Question ID: 79633780
- Title: Tailwind dont recognize className and dont generate css
- URL: https://stackoverflow.com/questions/79633780/tailwind-dont-recognize-classname-and-dont-generate-css
- Question author: Daniyar
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

**UPD:** I fix this problem with downloading tailwind from github.
here is tut for linux: 

    curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/download/v4.0.0/tailwindcss-linux-x64
    chmod +x tailwindcss-linux-x64
    mv tailwindcss-linux-x64 tailwindcss

**in src/input.css:**

    @import "tailwindcss";

**after that compile output.css:**

    ./tailwindcss -i ./src/input.css -o ./src/output.css --watch

**main.jsx**:

    import './output.css';




-----------

No Tailwind styles are visible on the initial page load during development. Styles don't appear after a manual browser refresh. No errors are displayed in the terminal or browser console.

The same setup worked with `text-9xl` in my v3 project, but not from TailwindCSS v4.

Environment:
* Node.js v24.0.1
* VS Code 1.98.2
* Tailwind CSS v4
* Vite with React

**main.jsx**
```js
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import  App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

**index.css**
```css
@import "tailwindcss";
```

**App.jsx:**
```js
function App() {
  return (
    <>
      <h1 className="text-9xl">Hello Tailwind</h1>
    </>
  )
}

export default App
```

**vite.config.js**
```js
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```
    
I tried to re-install Node.js, VSCode, NPM, TailwindCSS and etc.
