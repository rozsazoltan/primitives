# Stack Overflow Question 76491144

- Question ID: 76491144
- Title: Input clientWidth and scrollWidth are always equal
- URL: https://stackoverflow.com/questions/76491144/input-clientwidth-and-scrollwidth-are-always-equal
- Question author: baitendbidz
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using [Vuetify text-fields][1] and want to display a tooltip containing the content if the content is greater than the field width (user needs to scroll). The tooltip should only appear on hover (default behaviour). I started with the following

([Playground][2])

    <script setup lang="ts">
      import { ref, computed } from "vue";
    
      const currentValue = ref("");
      const textFieldComponent = ref<VTextField>();
    
      const isTextFieldCuttingOffContent = computed(() => {
        if (!textFieldComponent.value) {
          return false;
        }
    
        if (!currentValue.value) {
          return false;
        }
    
        return (
          textFieldComponent.value.$el.clientWidth <
          textFieldComponent.value.$el.scrollWidth
        );
      });
    </script>
    
    <template>
      <v-container style="width: 300px">
        <v-tooltip :text="currentValue" :disabled="!isTextFieldCuttingOffContent">
          <template v-slot:activator="{ props }">
            <div v-bind="props">
              <v-text-field
                ref="textFieldComponent"
                label="label goes here"
                v-model="currentValue"
              />
            </div>
          </template>
        </v-tooltip>
      </v-container>
    </template>

I also tried to use a watcher instead of a computed prop ([Playground][3])

The problem is that `isTextFieldCuttingOffContent` always returns false because `clientWidth` and `scrollWidth` are always equal. Do you have any ideas what's wrong or missing?


  [1]: https://vuetifyjs.com/en/components/text-fields/
  [2]: https://play.vuetifyjs.com/#eNqlU8GOmzAQ/ZVZq4esFGCl9ESTaKtIvfZSbQ/LHgiYxK2xLXtgdxXl3zs2kECiVqn2ZPC8N+/5jf18YF+NiduGs5QtXWGFQXAcGwMyV7tVxtBlbJ0pAFEbbREOYHk1h0LXpkFewhEqq2vIGPXI2JdMeWyhlUMoGmu5wqdcNhxWnjfLWMbuCTRAkL/hN8FluaF+WhG6Ay6ffgyV9cwTzhThTqVNgyjU7ntVbbTCjjwYm83uYbWGgyeS+Qpmd9diceu93Q8oIGlsrIIql44HmwDHTrzvMT7Tf7H72mzA/s1M/InLuJCCNn6KEvewvIlBo9NSBkaH71I++mWZdIOlMdIP8trIHHkY6rKNKFXMheIWHL5LTiN/9V1SWDw8mLd++AGJWksUBlLvhHDjLDIGaSlcvpW8pNLdv6Z06kldBzfQRk5qTPMCRZujttTkAMZq4yjDM4EopWgJvRXKCwXEpN5ZJfGo8urjgp9C5e/0VZJ0Lyc4mW+5JGRYYae5gz23dMoprI1qXQbgNIsxKhl7T8j8+fDJZBZ+4xRyNx36P42HdiYENmfdk4zq3MS/nFb0hMNVzPoC5ZIOl7N/nyl97BGNS5OkKBXRyL5obaw4JsrUySPBEtsoFDWPSl0/LuJF/JlsOxxvx9zV0dbqV8ctNcnYfCSDonq/QapHjhX6rYhid17iqnVCei23EWVd0jzsrSe6oI01L0pXJwvPKFNHylsK9dtdRF24EPPzYPJDRw7NfKcXL3icswAk5W59+QNG8+BG
  [3]: https://play.vuetifyjs.com/#eNqtVE1v2zAM/SussIML+KNAd/KSokOBXXcZukPdg2PLiTZZEiTabRHkv4+S7dRuhiDAlosj8fG9R1LS0559NSbtO85ytnKVFQbBcewMyFJt1wVDV7C7QgGI1miLsAfLmxgq3ZoOeR3DS4nVDg7QWN1CwYiqYF8K5VMqrRxC1VnLFT6WsuOw9ulRwQp2TaAJgvwVvwku6wei1YrQA3D1+GOK3EXzBOGOgYcOUajt96Z50AqPqVFTSsd9js8KJqO5kxiia1jfwd6HqboGoqtTG2nvsdcTinBnhAcwyQfp4Nb/LLXTqnF5GPyMgnND/09qsXkUHBq3h0oKIvgpatzFQBPXUoYFjXD9l0EMSuknLsdWDkxa8lTqbXSOb2r+haXMiGA1ZwqVHGLyLtqW16JEngNaSgoSq2w4t3RKaYG8NZIQ4cyu+oTMYikUt+DwTXI60S+eM4fbmxvzOp7tgEStJQoDuW8C4ebDKRjktXDlRvKaQlfnCjpyEuvkBvrESY15WaHoS9SWSPZgrDaOJvSeQCm16Am9EcoLBcQiPlgl8aTx6vOAn3/jr+zJEOm+LXCy3HBJyPCFreYOdtxSlUtYn7S6DsBlL+aobO49I/PvxWeLWfiNY5OH6dD6OB7aWSSwmA0vTtKWJv3ltKIXKtyNYgxQX/LptozvTk5/dojG5VlW1YrSyL7obao4Zsq02T3BMtspFC1Pat3e36a36Wey7XC+nXLXJhurXxy3RFKweCaDonm7QGpEzhXGrYTa7rzECXVGej23CfW6pnnYSyv6kDbX/BA6qSzcrUIdqN9SqN/uQ6srF9r8NJn8p5IDmWd69oKHmAUgKQ/f5z8exjEi
