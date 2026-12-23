# Stack Overflow Question 79473004

- Question ID: 79473004
- Title: Adding HeroUI after creating a ReactJS application via Vite
- URL: https://stackoverflow.com/questions/79473004/adding-heroui-after-creating-a-reactjs-application-via-vite
- Question author: Dreamer64
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm following the instruction [Here][1] trying to make HeroUI works with React app created via Vite. However, it doesn't seem to be working!

Tailwind CSS on the other hand is working perfectly, app running with no errors, but HeroUI components are not applied!!

my vite.config.js:

    import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react'
    import tailwindcss from '@tailwindcss/vite'
    
    // https://vite.dev/config/
    export default defineConfig({
      plugins: [
        react(),
        tailwindcss()
      ],
    })

my tailwind.config.js:

    import { heroui } from "@heroui/react";
    
    /** @type {import('tailwindcss').Config} */
    export default {
        content: [
            "./index.html",
            "./src/**/*.{js,ts,jsx,tsx}",
            "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
        ],
        theme: {
            extend: {},
        },
        darkMode: "class",
        plugins: [heroui()]
    }

my main.jsx:

    import { StrictMode } from 'react'
    import { createRoot } from 'react-dom/client'
    
    import {HeroUIProvider} from '@heroui/react'
    import App from './App.jsx'
    import './index.css'
    
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        
        <HeroUIProvider>
          <App />
        </HeroUIProvider>
        
      </StrictMode>,
    )

my index.css:

    @import "tailwindcss";

and my App.jsx:

    import {DateInput} from "@heroui/react";
    import {CalendarDate} from "@internationalized/date";
    import {Avatar} from "@heroui/react";
    
    export default function App() {
      return (
        <>
          <div className="bg-blue-500 text-white p-4">
            <h1>Hello, Vite + React!</h1>
          </div>
    
          <div className="flex w-full flex-wrap md:flex-nowrap gap-4">
            <DateInput
              className="max-w-sm"
              label={"Birth date"}
              placeholderValue={new CalendarDate(1995, 11, 6)} />
          </div>
    
          
    
        <div className="flex gap-3 items-center">
          <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
          <Avatar name="Junior" />
          <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
          <Avatar name="Jane" />
          <Avatar src="https://i.pravatar.cc/150?u=a04258114e29026702d" />
          <Avatar name="Joe" />
        </div>
    
        </>    
      )
    }

I've tried many different configurations but no use, I couldn't make the HeroUI components work so far. Any suggestion? did I miss something?

[1]: https://www.heroui.com/docs/frameworks/vite
