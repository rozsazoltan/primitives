# Stack Overflow Question 79576371 — Answers

- Question ID: 79576371
- Question title: Is there a way to run Tailwind and DaisyUI in React-based chrome extension's content scripts?
- Question URL: https://stackoverflow.com/questions/79576371/is-there-a-way-to-run-tailwind-and-daisyui-in-react-based-chrome-extensions-con
- Question author: Monkey
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79576581
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79576371/is-there-a-way-to-run-tailwind-and-daisyui-in-react-based-chrome-extensions-con/79576581#79576581
- Question author: Monkey

### Answer Markdown

Since TailwindCSS is working and only DaisyUI isn't, I started looking in a different direction. For building web components with DaisyUI, using Lit is recommended. With Lit, you can implement DaisyUI's design inline within your component.

* [Install DaisyUI for Lit](https://daisyui.com/docs/install/lit) - DaisyUI v5 Docs

The documentation helps with creating a completely new Vite project:

```
npm create vite@latest ./ -- --template lit
```

However, if you don't want to do that, you only need the following additional setup for using Lit:

```none
npm install lit
```

* [What is Lit?](https://lit.dev/docs/) - Lit Docs
* [Working with Shadow DOM](https://lit.dev/docs/components/shadow-dom/) - Lit Docs

With Lit, you can easily declare custom elements. These are special web components that you can later use inside the shadow DOM.

* [Web API: Using custom elements](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements) - MDN Docs
* [Window: customElements property](https://developer.mozilla.org/en-US/docs/Web/API/Window/customElements) - MDN Docs

### With Babel Decorators
```js
import { LitElement, html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';

// Define a custom Lit component
@customElement('my-element')
class MyElement extends LitElement {
  // ...
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <my-element></my-element>
  </StrictMode>
);
```

### Without Babel Decorators
```js
import { LitElement, html, unsafeCSS } from 'lit';

// Define a custom Lit component
class MyElement extends LitElement {
  // ...
}
customElements.define('my-element', MyElement);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <my-element></my-element>
  </StrictMode>
);
```

### Your Example
**src/content/index.tsx**
```js
import { LitElement, html, unsafeCSS } from 'lit';
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import globalStyles from './index.css?inline';  // Assuming your TailwindCSS setup is working here

// Define a custom Lit component
class MyElement extends LitElement {
  // You can define styles that are scoped to this component
  static styles = [unsafeCSS(globalStyles)];

  // Render the Lit element inside a Shadow DOM
  render() {
    return html`
      <div class="card">
        <figure>
          <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes"
          />
        </figure>
        <div class="card-body">
          <h2 class="card-title">Card Title</h2>
          <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
          <div class="card-actions justify-end">
            <button class="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    `;
  }
}
customElements.define('my-element', MyElement);

// Wait until the target element is loaded in the DOM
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

// Now let's integrate this LitElement into the React content script
const TARGET_ID = 'secondary';
waitForElement(TARGET_ID, (el) => {
  const shadowRoot = document.createElement('div');
  el.prepend(shadowRoot);

  // Create a shadow DOM for the element
  const shadowDOM = shadowRoot.attachShadow({ mode: 'open' });

  // React app root
  const appRoot = document.createElement('div');
  shadowDOM.append(appRoot);

  // Add a global style reset to avoid conflicts with the parent document styles
  const styleReset = document.createElement('style');
  styleReset.textContent = `:host { all: initial; }`;
  shadowDOM.append(styleReset);

  // Render React component into the shadow DOM
  createRoot(appRoot).render(
    <StrictMode>
      <my-element></my-element>  {/* Use the LitElement custom element here */}
    </StrictMode>
  );
});
```

**Note**: For the sake of a clearer example, I didn't give it a very good name: feel free to personalize it.

* [Playground: Vite + React + TailwindCSS + DaisyUI + Lit](https://stackblitz.com/edit/vitejs-vite-pclqs5d6?file=src%2Fmain.tsx) - StackBlitz.com
