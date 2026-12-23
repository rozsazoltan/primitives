# Stack Overflow Question 79671276 — Answers

- Question ID: 79671276
- Question title: React tailwindcss and catalyst dark mode toggle not changing
- Question URL: https://stackoverflow.com/questions/79671276/react-tailwindcss-and-catalyst-dark-mode-toggle-not-changing
- Question author: Iulian Glăvan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79672010
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79671276/react-tailwindcss-and-catalyst-dark-mode-toggle-not-changing/79672010#79672010
- Question author: Iulian Glăvan

### Answer Markdown

So the question contains several inaccuracies. From the comments, it became clear that you're using v4. However, by following the v3 to v4 migration guide, it's quickly apparent that the JS-based `tailwind.config.js` configuration is no longer usable from v4 onward. Instead, a CSS-first configuration approach has been introduced.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

Accordingly, you haven't shared the configuration of your main CSS file, even though in the comments you mentioned that you followed the new guidelines and added this:

* [**How to use custom color themes in TailwindCSS v4**](https://stackoverflow.com/a/79499827/15167500) - StackOverflow
* [TailwindCSS v4 dark theme by class not working without dark tag](https://stackoverflow.com/a/79487340/15167500) - StackOverflow
* [How to use theme configuration in newer CSS-first approach of Tailwind](https://stackoverflow.com/a/79570803/15167500) - StackOverflow
* [**Tailwind dark mode not working even after configuring - dark: classes are always active / take preference**](https://stackoverflow.com/a/79633702/15167500) - StackOverflow

```css
@custom-variant dark (&:where(.dark, .dark *));
```

So, why isn't it working? Well, you need to properly follow the new installation steps for v4:

* [How to install TailwindCSS v4 with React.js](https://stackoverflow.com/a/79500392/15167500) - StackOverflow

And after that, the manual dark mode toggle option from the documentation:

* [Dark Mode](https://tailwindcss.com/docs/dark-mode) - TailwindCSS v4 Docs
* [Toggling dark mode manually](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v4 Docs

Based on your code, you primarily want to enforce the value stored in localStorage, and if that’s missing, you'd fall back to the `prefers-color-scheme` setting. You intend to handle dark mode using the `.dark` class. For this, the following is required:

<!-- begin snippet: js hide: false console: true babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { createContext, useContext, useEffect, useState } = React;

    console.warn("⚠️ localStorage is not available in SO code-snippet, falling back to in-memory storage");
    const store = {};
    const localStorageSkeleton = {
      getItem: (key) => store[key] ?? null,
      setItem: (key, value) => { store[key] = String(value); },
      removeItem: (key) => { delete store[key]; },
      clear: () => { for (const key in store) delete store[key]; },
    };

    const applyTheme = (theme) => {
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(theme);
    };

    const ThemeContext = createContext({
      theme: "light",
      toggleTheme: () => {},
    });

    const ThemeProvider = ({ children }) => {
      const [theme, setTheme] = useState("light");
      
      useEffect(() => {
        localStorageSkeleton.setItem("theme", theme);
        applyTheme(theme);
      }, [theme]);

      useEffect(() => {
        const stored = localStorageSkeleton.getItem("theme");
        const resolved = stored || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
        setTheme(resolved);
      }, []);

      const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
      };

      return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
          <div key={theme}>{children}</div>
        </ThemeContext.Provider>
      );
    };

    const useTheme = () => useContext(ThemeContext);

    const ThemeToggle = () => {
      const { theme, toggleTheme } = useTheme();
      return (
        <button
          onClick={toggleTheme}
          className="fixed top-4 right-4 px-4 py-2 bg-zinc-200 dark:bg-zinc-700 text-black dark:text-white rounded shadow"
        >
          {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
        </button>
      );
    };

    const App = () => (
      <ThemeProvider>
        <main className="p-8 text-center bg-white text-sky-500 dark:bg-black dark:text-sky-300">
          <h1 className="text-3xl font-bold mb-4">Theme Toggle with React + Tailwind CDN</h1>
          <p className="text-lg">This is a working example using dark and light modes.</p>
          <ThemeToggle />
        </main>
      </ThemeProvider>
    );

    ReactDOM.createRoot(document.getElementById("root")).render(<App />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @custom-variant dark (&:where(.dark, .dark *));
    </style>

    <div id="root"></div>

<!-- end snippet -->
