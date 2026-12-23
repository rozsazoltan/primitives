# Stack Overflow Question 79830580 — Answers

- Question ID: 79830580
- Question title: Manual dark mode toggle, but by default it should follow the system scheme
- Question URL: https://stackoverflow.com/questions/79830580/manual-dark-mode-toggle-but-by-default-it-should-follow-the-system-scheme
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79830581
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79830580/manual-dark-mode-toggle-but-by-default-it-should-follow-the-system-scheme/79830581#79830581
- Question author: rozsazoltan

### Answer Markdown

You only need to extend the dark variant with a much more comprehensive scope:
```css
@custom-variant dark {
  &:where(.dark, .dark *) {
    @slot;
  }

  @media (prefers-color-scheme: dark) {
    &:where(.system, .system *) {
      @slot;
    }
  }
}
```

Additionally, the color scheme can be set globally for both, and then separately for `.light` and `.dark`.
```css
:root {
  color-scheme: light dark;
}
.dark {
  color-scheme: dark;
}
.light {
  color-scheme: light;
}
```

At this point, the toggle button switches between `.system`, `.light`, and `.dark` without JS checking the system preference.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const button = document.getElementById('themeToggle');
    const themes = ['system', 'light', 'dark'];

    function setTheme(theme) {
      document.body.className = theme;
      button.textContent = `Theme: ${theme}`;
    }

    button.addEventListener('click', () => {
      const current = document.body.classList[0];
      const nextIndex = (themes.indexOf(current) + 1) % themes.length;
      const next = themes[nextIndex];
      setTheme(next);
    });

    // Initialize default theme
    setTheme('system');
    // TODO: save the current value in localStorage and restore it on page load; if the value is missing, default to system. In this code snippet, we cannot include localStorage examples

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    :root {
      color-scheme: light dark;
    }
    .dark {
      color-scheme: dark;
    }
    .light {
      color-scheme: light;
    }

    @custom-variant dark {
      &:where(.dark, .dark *) {
        @slot;
      }

      @media (prefers-color-scheme: dark) {
        &:where(.system, .system *) {
          @slot;
        }
      }
    }
    </style>

    <button id="themeToggle" class="bg-gray-100 text-black dark:bg-gray-600 dark:text-white m-4 p-2 rounded cursor-pointer">Theme: system</button>

<!-- end snippet -->
