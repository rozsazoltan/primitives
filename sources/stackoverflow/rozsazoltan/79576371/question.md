# Stack Overflow Question 79576371

- Question ID: 79576371
- Title: Is there a way to run Tailwind and DaisyUI in React-based chrome extension's content scripts?
- URL: https://stackoverflow.com/questions/79576371/is-there-a-way-to-run-tailwind-and-daisyui-in-react-based-chrome-extensions-con
- Question author: Monkey
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying build a chrome extension using vite, react and tailwind. When I use DaisyUI inside of the popup it works just fine but when I try to add it to my content script, it just isn't showing up.
versions that i'm working with – tailwind: 4.1.3, daisyui: 5.0.19

I've tried creating a shadow DOM and rooting the app inside of it because I read that the document's original styles may interfere with tailwind and daisyui (and vice versa)

Here's the code that I have right now

**src/content/index.tsx**
```
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import css from './index.css?inline';
const TARGET_ID = 'secondary';

const waitForElement = (id: string, callback: (el: HTMLElement) => void) => {
    const el = document.getElementById(id);
    if (el) {
        callback(el);
        return;
    }

    const observer = new MutationObserver(() => {
        const found = document.getElementById(id);
        if (found) {
            observer.disconnect();
            callback(found);
        }
    });

    observer.observe(document.body, { childList: true, subtree: true });
};

waitForElement(TARGET_ID, (el) => {
    const shadowRoot = document.createElement('div');
    el.prepend(shadowRoot);
    const shadowDOM = shadowRoot.attachShadow({ mode: 'open' });
    const appRoot = document.createElement('div');
    shadowDOM.append(appRoot);
    const styleReset = document.createElement('style');
    styleReset.textContent = `:host {all: initial;}`;
    shadowDOM.append(styleReset);
    createRoot(appRoot).render(
        <StrictMode>
            <style type='text/css'>{css}</style>
            <div className='card bg-base-100 w-96 shadow-sm'>
                <figure>
                    <img
                        src='https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp'
                        alt='Shoes'
                    />
                </figure>
                <div className='card-body'>
                    <h2 className='card-title'>Card Title</h2>
                    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                    <div className='card-actions justify-end'>
                        <button className='btn btn-primary'>Buy Now</button>
                    </div>
                </div>
            </div>
        </StrictMode>
    );
});
```

**src/content/index.css**
```css
@import 'tailwindcss';
@plugin 'daisyui';
```

**vite.content-config.js**
```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [react(), tailwindcss()],
    build: {
        outDir: 'build',
        rollupOptions: {
            input: {
                content: './src/content/index.tsx',
            },
            output: {
                entryFileNames: 'assets/[name].js',
            },
        },
        emptyOutDir: false,
    },
});
```
