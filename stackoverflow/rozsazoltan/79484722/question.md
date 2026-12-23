# Stack Overflow Question 79484722

- Question ID: 79484722
- Title: Error with React-TailwindCSS Datepicker in React 18: Cannot read properties of undefined
- URL: https://stackoverflow.com/questions/79484722/error-with-react-tailwindcss-datepicker-in-react-18-cannot-read-properties-of-u
- Question author: D Binara
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to add the react-tailwindcss-datepicker to my project by following the documentation here:

https://react-tailwindcss-datepicker.vercel.app/install

However, I'm encountering the following error:

    react-jsx-runtime.development.js:348 Uncaught TypeError: Cannot read properties of undefined (reading 'A')

    The above error occurred in the <Datepicker> component:


I added the following configuration to my tailwind.config.js:

> tailwind.config.js

    /** @type {import('tailwindcss').Config} */
    export default {
      content: [
        './index.html',
        './src/**/*.{js,jsx,ts,tsx}',
        './node_modules/react-tailwindcss-datepicker/dist/index.esm.js',
      ],
      theme: {
        extend: {},
      },
      plugins: [require('@tailwindcss/forms')],
    };

I used the Datepicker component like this:

    import { useState } from "react"; 
    import Datepicker from "react-tailwindcss-datepicker";
    
    const App = () => { 
        const [value, setValue] = useState({ 
            startDate: null, 
            endDate: null
        });
    
        return (
            <Datepicker 
                value={value} 
                onChange={newValue => setValue(newValue)}
            /> 
        );
    };
    
    export default App;

I installed the required packages using the following commands:

    npm install dayjs
    npm add react-tailwindcss-datepicker@1.7.3

Even after following the documentation, I am facing the error mentioned above. It seems related to undefined properties when rendering the <Datepicker> component.

Can anyone help me understand what the issue is or suggest a solution?
