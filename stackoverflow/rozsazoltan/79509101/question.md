# Stack Overflow Question 79509101

- Question ID: 79509101
- Title: PrimeVue Theme Styles
- URL: https://stackoverflow.com/questions/79509101/primevue-theme-styles
- Question author: Asking
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using PrimeVue with TailwindCSS and have defined a custom theme preset using definePreset from @primevue/themes. However, my custom background color for the primary button is not being applied unless I use !important.

```
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import { definePreset } from '@primevue/themes'

const MyPreset = definePreset(Aura, {
    components: {
        button: {
           label: {
               font: {
                  weight: 'bold',
                }
            },
            primary: {
                background: '#b8e3ff', // Not applying unless I use !important
                color: 'red',
                hover: {
                    background: '#b8e3ff',
                }
            }
        }
    }
})

const app = createApp(App)
app.use(PrimeVue, {
    theme: {
        preset: MyPreset,
        options: {
            cssLayer: {
                name: 'primevue',
                order: 'tailwind-base, primevue, tailwind-utilities'
            }
        }
    }
}).mount('#app')

```
Important to note that the fontWeight for label is working properly without `important`.
<br>
The background: '#b8e3ff' on my primary button does not apply unless I add !important.
Is there a way to fix this issue without relying on !important?
