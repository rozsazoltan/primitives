# Stack Overflow Question 79671276

- Question ID: 79671276
- Title: React tailwindcss and catalyst dark mode toggle not changing
- URL: https://stackoverflow.com/questions/79671276/react-tailwindcss-and-catalyst-dark-mode-toggle-not-changing
- Question author: Iulian Glăvan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Tailwind, the latest version, and some Catalyst UI kit for the components.
I see that the catalyst has already dark: included in the classes.

I've created a context and a component for a toggle that stores the toggle value, either light or dark, and then loading from ther into the HTML DOM as a class light or dark.

But even if I see that the toggle works and stores it, and the DOM HTML changes the class as UI, I don't see any changes.
Ah, if I switch my theme from my device or Chrome, it will change, but not from my application.


        module.exports = {
      content: ["./src/**/*.{js,ts,jsx,tsx}"],
      darkMode: "class",  
      theme: { extend: {} },
      plugins: [],
    };


ThemeContext.tsx:

    import { createContext, useContext, useEffect, useState } from "react";
    
    type Theme = "light" | "dark";
    
    const ThemeContext = createContext<{
      theme: Theme;
      toggleTheme: () => void;
    }>({
      theme: "light",
      toggleTheme: () => {},
    });
    
    export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
      const [theme, setTheme] = useState<Theme>("light");
    
      useEffect(() => {
        const stored = localStorage.getItem("theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const resolved = stored === "dark" || (!stored && prefersDark) ? "dark" : "light";
        setTheme(resolved);
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(resolved);
      }, []);
    
      const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(newTheme);
      };
    
      return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
          {/* 🔁 forțează rerender pe schimbare de temă */}
          <div key={theme}>{children}</div>
        </ThemeContext.Provider>
      );
    };
    
    export const useTheme = () => useContext(ThemeContext);



The toggle button:

    import { useTheme } from "../contexts/ThemeContext";
    
    export default function ThemeToggle() {
      const { theme, toggleTheme } = useTheme();
    
      return (
        <button
          onClick={toggleTheme}
          className="fixed top-4 right-4 px-4 py-2 bg-zinc-200 dark:bg-zinc-700 text-black dark:text-white rounded"
        >
          {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
        </button>
      );
    }

And also added it in the App.tsx


     ..   function App() {
          return (
            <ThemeProvider>
            <AuthProvider>
              <Router>
                <AppRoutes />
              </Router>
            </AuthProvider>
            </ThemeProvider>
          );
        }
        
        export default App;



The index.html


    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <link rel="icon" type="image/svg+xml" href="/vite.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Vialis</title>
      </head>
      <body>
        <div id="root"></div>
        <script type="module" src="/src/main.tsx"></script> 
        <script>
      const userTheme = localStorage.getItem("theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (userTheme === "dark" || (!userTheme && prefersDark)) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    </script>
      </body>
    </html>


I also tried without using the     

    <script>
      const userTheme = localStorage.getItem("theme");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (userTheme === "dark" || (!userTheme && prefersDark)) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    </script>



I'm out of tries.. Do you have any idea what to try? 
