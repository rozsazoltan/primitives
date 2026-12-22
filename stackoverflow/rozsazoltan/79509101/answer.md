# Stack Overflow Question 79509101 — Answers

- Question ID: 79509101
- Question title: PrimeVue Theme Styles
- Question URL: https://stackoverflow.com/questions/79509101/primevue-theme-styles
- Question author: Asking
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79509140
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79509101/primevue-theme-styles/79509140#79509140
- Question author: Asking

### Answer Markdown

The default Styled Mode classes are designed for the `colorScheme`, so they are more strict than without it. Therefore, to override styles without using `!important`, you need to define the override styles within the `colorScheme` for both light and dark modes.

* [Theming Component in Styled Mode](https://primevue.org/theming/styled/#component) - PrimeVue v4 Docs

In a way, it's logical that if you want to override the original colors, they will almost always differ between light and dark modes. So, you will likely need to customize both modes.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue;

    const app = createApp();

    const MyPreset = PrimeVue.definePreset(PrimeVue.Themes.Aura, {
      components: {
        button: {
          primary: {
            // weaker rule than the default button.colorScheme.*.primary.background
            background: '#000',
          },
          colorScheme: {
            light: {
              label: {
                font: {
                  weight: 'bold',
                },
              },
              primary: {
                // stronger rule then button.primary.background
                background: '#b8e3ff',
                color: 'red',
                hover: {
                  background: '#b8e3ff',
                },
              },
            },
            dark: {
              /* ... */
            },
          },
        },
      },
    })

    app.use(PrimeVue.Config, {
      theme: {
        preset: MyPreset,
      },
    });

    app.component('p-button', PrimeVue.Button);

    app.mount('#app');

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>
    <script src="https://unpkg.com/primevue/umd/primevue.min.js"></script>
    <script src="https://unpkg.com/@primevue/themes/umd/aura.min.js"></script>

    <div id="app">
      <p-button
        label="test"
      />
    </div>

<!-- end snippet -->

Alternatively, you can use Unstyled Mode if you want full customization.

* [Theming with Unstyled Mode](https://primevue.org/theming/unstyled/) - PrimeVue v4 Docs
