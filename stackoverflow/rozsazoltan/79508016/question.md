# Stack Overflow Question 79508016

- Question ID: 79508016
- Title: My react and tailwind app are applying the class but the style does not change
- URL: https://stackoverflow.com/questions/79508016/my-react-and-tailwind-app-are-applying-the-class-but-the-style-does-not-change
- Question author: Luckkks
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have theme change functionality in my app using context. The theme (dark/light) class is being applied, but the colors don't change. I don't know if it's my tailwind config because when I try to type the "bg-primary" in the header, the autocomplete doesn't show the primary var, or it's the ThemeContext logic.

ThemeContext.tsx

        import React, { Dispatch, SetStateAction, ReactNode } from "react";
    
    const getInitialTheme = () => {
        if (typeof window !== "undefined" && window.localStorage) {
            const storedPrefs = window.localStorage.getItem("color-theme") as
                | "light"
                | "dark"
                | null;
            if (storedPrefs) {
                return storedPrefs;
            }
        }
        return "light";
    };
    
    interface ThemeContextType {
        theme: "light" | "dark";
        setTheme: Dispatch<SetStateAction<"light" | "dark">>;
    }
    
    export const ThemeContext = React.createContext<ThemeContextType | undefined>(
        undefined,
    );
    
    export const ThemeProvider = ({ children }: { children: ReactNode }) => {
        const [theme, setTheme] = React.useState<"light" | "dark">(getInitialTheme);
    
        const rawSetTheme = (theme: "light" | "dark") => {
            const root = window.document.documentElement;
            const isDark = theme === "dark";
    
            root.classList.remove(isDark ? "light" : "dark");
            root.classList.add(theme);
    
            localStorage.setItem("color-theme", theme);
        };
    
        React.useEffect(() => {
            rawSetTheme(theme);
        }, [theme]);
    
        return (
            <ThemeContext.Provider value={{ theme, setTheme }}>
                {children}
            </ThemeContext.Provider>
        );
    };

ThemeToggler.tsx

    import { ReactElement } from "react";
    import { useTheme } from "../../hooks/useTheme";
    import { Sun, Moon } from "lucide-react";
    
    function ThemeToggler(): ReactElement {
        const { theme, setTheme } = useTheme();
    
        function toggleTheme() {
            setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
        }
        return theme === "light" ? (
            <Moon onClick={toggleTheme} />
        ) : (
            <Sun onClick={toggleTheme} />
        );
    }
    
    export default ThemeToggler;

useTheme.tsx

    import { useContext } from "react";
    import { ThemeContext } from "../Contexts/ThemeContext";
    
    export const useTheme = () => {
        const context = useContext(ThemeContext);
        if (!context) {
            throw new Error("useTheme deve ser usado dentro de um ThemeProvider");
        }
        return context;
    };

Header.tsx

    import { ReactElement } from "react";
    import ThemeToggler from "../ui/ThemeToggler";
    
    function Header(): ReactElement {
        return (
            <header
                className={
                    "flex h-20 w-svw items-center justify-between px-4 text-xl"
                }
            >
                <div>
                    <h1>CashierApp</h1>
                </div>
                <div>
                    <nav>
                        <ul className="flex flex-row items-center gap-8">
                            <li>Home</li>
                            <li>Controle de caixa</li>
                            <li>Cadastros</li>
                        </ul>
                    </nav>
                </div>
                <div>
                    <ThemeToggler />
                </div>
            </header>
        );
    }
    
    export default Header;

tailwind.config.ts

    /** @type {import('tailwindcss').Config} */
    export default {
        content: ["./index.html", "./src/**/*.{html,js,jsx,ts,tsx}"],
        theme: {
            extend: {
                colors: {
                    primary: "var(--color-bg-primary)",
                    secondary: "var(--color-bg-secondary)",
                    textPrimary: "var(--color-text-primary)",
                    textSecondary: "var(--color-text-secondary)",
                    textAccent: "var(--color-text-accent)",
                },
            },
        },
        plugins: [],
    };

Edit: I'm using tailwindcss v4, and my css file has the following statements:

@import "tailwindcss";

@tailwind utilities;
