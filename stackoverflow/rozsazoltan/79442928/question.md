# Stack Overflow Question 79442928

- Question ID: 79442928
- Title: Tailwind purging styles which are being used
- URL: https://stackoverflow.com/questions/79442928/tailwind-purging-styles-which-are-being-used
- Question author: Divyansh Kumar
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am transitioning from Bootstrap to Tailwind css and am facing a problem. I am using tailwind classes for background colors in my div tags but they are not being show. Please find the code attached below.


tailwind.confing.js

        export default {
      content: [
        './index.html',
        './src/**/*.{js,jsx,ts,tsx}', // Check the extensions of your React components
      ],
      safelist: [
        'bg-black-500', // Add any background color classes or other classes that you are using
        'bg-red-500',
        'bg-green-500',
      ],
      theme: {
        extend: {},
      },
      plugins: [],
    }

index.css

    @tailwind base;
    @tailwind components;
    @tailwind utilities;


and App.jsx

    import { useState } from 'react'
    import reactLogo from './assets/react.svg'
    import viteLogo from '/vite.svg'
    import './App.css'
    
    function App() {
      const [count, setCount] = useState(0)
    
      return (
        <>
    
         <div className="grid grid-cols-3">
         <div className='bg-black-500'>hi 1</div>
          <div className='bg-red-500'>hi</div>
          <div className="bg-green-500">hi</div>
        
         </div>
        </>
      )
    }
    
    export default App


postcss.config.cjs

    module.exports = {
      plugins: [
        require('tailwindcss'),
        require('autoprefixer'),
      ],
    };


I have checked using dev tools to ensure that tailwind is being detected and that background color is being purged.
