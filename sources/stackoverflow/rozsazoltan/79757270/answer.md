# Stack Overflow Question 79757270 — Answers

- Question ID: 79757270
- Question title: How to enable globally smooth color transition for dark mode toggle in Tailwind CSS v4.1?
- Question URL: https://stackoverflow.com/questions/79757270/how-to-enable-globally-smooth-color-transition-for-dark-mode-toggle-in-tailwind
- Question author: DevWebTk
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79757414
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79757270/how-to-enable-globally-smooth-color-transition-for-dark-mode-toggle-in-tailwind/79757414#79757414
- Question author: DevWebTk

### Answer Markdown

I would simply add it to `*` in CSS:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    /* changed the behavior of dark: (default: based on prefers-color-scheme) to work based on the presence of the .dark parent class */
    @custom-variant dark (&:where(.dark, .dark *));

    @theme {
      --color-pink: #eb6bd8;
    }

    @layer theme {
      * {
        @apply transition-colors duration-500 ease-linear;
      }
      
      :root, :host {    
        @variant dark {
          --color-pink: #8e0d7a;
        }
      }
    }
    </style>

    <button class="size-20 bg-pink dark:text-white">Click Here</button>
    <div class="w-50 h-12 bg-purple-200 dark:bg-purple-900 dark:text-white">
      Lorem Ipsum
    </div>

<!-- end snippet -->
