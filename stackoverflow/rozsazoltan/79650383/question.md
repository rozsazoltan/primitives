# Stack Overflow Question 79650383

- Question ID: 79650383
- Title: Create React App (CRA): Shadcn framework looks weird
- URL: https://stackoverflow.com/questions/79650383/create-react-app-cra-shadcn-framework-looks-weird
- Question author: SCH361
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

For an existing Create React App (CRA) I wanted to install the shadcn framework to use some components like the date-picker. 

I installed shadcn manually like stated [here][1] a few times but my components just doesn't look like the ones on the website (see attached picture). 

I switched off preflight, because tailwind messed my custom design pretty bad. Is there an option to just use tailwind on the shadcn-components?

[![shadcn date-picker](https://i.sstatic.net/Ffbo5TVo.png)](https://i.sstatic.net/Ffbo5TVo.png)

This is my `lib/utils.ts`:

```import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}
```

And this my `tailwind.config.ts`:
```
/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {},
    },
    plugins: [],
    corePlugins: {
        /* Disable preflight so that it doesn't mess up my design */
        preflight: false,
    }
}
```

**What I also tried:**
I tried to wrap the example-content from shadcn into a specific container, which I enabled in my tailwind.config.js like this but it didn't work:

```
export const LandingPageHero: React.FC = () => {
    const [date, setDate] = React.useState<DateRange | undefined>({
        from: new Date(2022, 0, 20),
        to: addDays(new Date(2022, 0, 20), 20),
    })

    return (
        <section id={"hero-landing-page"}>
            {/* Background and other custom JSX */}
           
                        {/* TODO: Searchbar */}
                        <div className={"shadcn-container"}>
                            <div className={cn("grid gap-2")}>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            id="date"
                                            variant={"outline"}
                                            className={cn(
                                                "w-[300px] justify-start text-left font-normal",
                                                !date && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon/>
                                            {date?.from ? (
                                                date.to ? (
                                                    <>
                                                        {format(date.from, "LLL dd, y")} -{" "}
                                                        {format(date.to, "LLL dd, y")}
                                                    </>
                                                ) : (
                                                    format(date.from, "LLL dd, y")
                                                )
                                            ) : (
                                                <span>Pick a date</span>
                                            )}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar
                                            initialFocus
                                            mode="range"
                                            defaultMonth={date?.from}
                                            selected={date}
                                            onSelect={setDate}
                                            numberOfMonths={2}
                                            className={"rounded-md border"}
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>
        </section>
    );
};
```

Thank you for your time!


  [1]: https://ui.shadcn.com/docs/installation/manual
