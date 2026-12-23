# Stack Overflow Question 79676275 — Answers

- Question ID: 79676275
- Question title: Create layout boxes HTML and CSS
- Question URL: https://stackoverflow.com/questions/79676275/create-layout-boxes-html-and-css
- Question author: Henrique
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79676344
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79676275/create-layout-boxes-html-and-css/79676344#79676344
- Question author: Henrique

### Answer Markdown

You can arrange them in a single row or three columns by using a `grid` or `flex` parent container. You're using flex, which is correct. If you want to align all items to the top of the flex container, you need to use the `items-start` class.

* [align-items: `start`](https://tailwindcss.com/docs/align-items#start) - TailwindCSS v4 Docs

Okay, now each child consists of two parts: a title and content.

To ensure the title is included in the total height of the element, you shouldn't use absolute positioning. However, if you still want to use it, you'll need to account for this by adding a margin-top above the content to make space for the green title in the odd-numbered elements.

Here a example:

* [Tailwind Play](https://play.tailwindcss.com/gD3eSPQuCx)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-olive: #647e49;
      --color-ocean: #00302b;
    }
    </style>

    <div class="flex flex-row items-start justify-center gap-12 bg-stone-900 p-4 text-white">
      <div class="group relative w-full max-w-sm odd:mt-8 even:mb-8">
        <div class="absolute left-0 z-10 group-odd:-top-8 group-even:-bottom-8">
          <span class="bg-olive px-2 text-xl font-bold text-ocean group-odd:pt-1 group-odd:pb-6 group-even:pt-6 group-even:pb-1">Missão</span>
        </div>
        <div class="relative z-20 rounded-3xl border-2 border-orange-500 bg-stone-900 p-4">
          <p class="italic">Desenvolver formulações bioativas personalizadas que promovem produtos mais saudáveis, seguros e alinhados às demandas atuais</p>
        </div>
      </div>

      <div class="group relative w-full max-w-sm odd:mt-8 even:mb-8">
        <div class="absolute left-0 z-10 group-odd:-top-8 group-even:-bottom-8">
          <span class="bg-olive px-2 text-xl font-bold text-ocean group-odd:pt-1 group-odd:pb-6 group-even:pt-6 group-even:pb-1">Visão</span>
        </div>
        <div class="relative z-20 rounded-3xl border-2 border-orange-500 bg-stone-900 p-4">
          <p class="italic">Ser referência em soluções naturais e sustentáveis para a conservação alimentar no Brasil</p>
        </div>
      </div>

      <div class="group relative w-full max-w-sm odd:mt-8 even:mb-8">
        <div class="absolute left-0 z-10 group-odd:-top-8 group-even:-bottom-8">
          <span class="bg-olive px-2 text-xl font-bold text-ocean group-odd:pt-1 group-odd:pb-6 group-even:pt-6 group-even:pb-1">Valores</span>
        </div>
        <div class="relative z-20 rounded-3xl border-2 border-orange-500 bg-stone-900 p-4">
          <p class="italic">
            Inovação responsável;<br />
            Transparência;<br />
            Atuação colaborativa e inclusiva;<br />
            Segurança alimentar e Sustentabilidade
          </p>
        </div>
      </div>
    </div>


<!-- end snippet -->

More reusable:

* [Tailwind Play](https://play.tailwindcss.com/PhOwu6TxAH?file=css)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <div class="cards">
      <div class="card">
        <div class="title">
          <span>Missão</span>
        </div>
        <div class="content">
          <p>Desenvolver formulações bioativas personalizadas que promovem produtos mais saudáveis, seguros e alinhados às demandas atuais</p>
        </div>
      </div>

      <div class="card">
        <div class="title">
          <span>Visão</span>
        </div>
        <div class="content">
          <p>Ser referência em soluções naturais e sustentáveis para a conservação alimentar no Brasil</p>
        </div>
      </div>

      <div class="card">
        <div class="title">
          <span>Valores</span>
        </div>
        <div class="content">
          <p>
            Inovação responsável;<br />
            Transparência;<br />
            Atuação colaborativa e inclusiva;<br />
            Segurança alimentar e Sustentabilidade
          </p>
        </div>
      </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @theme {
      --color-olive: #647e49;
      --color-ocean: #00302b;
    }

    @layer components {
      .cards {
        @apply flex flex-row items-start justify-center gap-12 bg-stone-900 p-4 text-white;

        div.card {
          @apply relative w-full max-w-sm;

          .title {
            @apply absolute left-0 z-10;

            span {
              @apply bg-olive px-2 text-xl font-bold text-ocean;
            }
          }

          .content {
            @apply relative z-20 rounded-3xl border-2 border-orange-500 bg-stone-900 p-4;

            p {
              @apply italic;
            }
          }

          @variant odd {
            @apply mt-8;

            .title {
              @apply -top-8;

              span {
                @apply pt-1 pb-6;
              }
            }
          }

          @variant even {
            @apply mb-8;

            .title {
              @apply -bottom-8;

              span {
                @apply pt-6 pb-1;
              }
            }
          }
        }
      }
    }
    </style>


<!-- end snippet -->

With pseudo-elements:

* [Tailwind Play](https://play.tailwindcss.com/swprRKbJg7?file=css)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <div class="cards">
      <div data-title="Missão">
        <p class="italic">Desenvolver formulações bioativas personalizadas que promovem produtos mais saudáveis, seguros e alinhados às demandas atuais</p>
      </div>

      <div data-title="Visão">
        <p class="italic">Ser referência em soluções naturais e sustentáveis para a conservação alimentar no Brasil</p>
      </div>

      <div data-title="Valores">
        <p class="italic">
          Inovação responsável;<br />
          Transparência;<br />
          Atuação colaborativa e inclusiva;<br />
          Segurança alimentar e Sustentabilidade
        </p>
      </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @theme {
      --color-olive: #647e49;
      --color-ocean: #00302b;
    }

    @layer components {
      .cards {
        position: relative;
        z-index: -2;
        
        display: flex;
        align-items: flex-start;
        justify-content: center;
        gap: calc(var(--spacing) * 12);
        background-color: var(--color-stone-900);
        padding: calc(var(--spacing) * 4);
        color: var(--color-white);

        div[data-title] {
          position: relative;
          width: 100%;
          max-width: var(--container-sm);

          border-radius: var(--radius-3xl);
          border-width: 2px;
          border-color: var(--color-orange-500);
          background-color: var(--color-stone-900);
          padding: calc(var(--spacing) * 4);

          &::before {
            content: attr(data-title);
            position: absolute;
            z-index: -1;
            left: -2px;
            padding-inline: calc(var(--spacing) * 2);
            background-color: var(--color-olive);
            font-size: var(--text-xl);
            line-height: var(--tw-leading, var(--text-xl--line-height));
            font-weight: var(--font-weight-bold);
            color: var(--color-ocean);
          }

          @variant odd {
            margin-top: calc(var(--spacing) * 9);

            &::before {
              top: calc(var(--spacing) * -9);
              padding-top: calc(var(--spacing) * 1);
              padding-bottom: calc(var(--spacing) * 6);
            }
          }

          @variant even {
            margin-bottom: calc(var(--spacing) * 9);

            &::before {
              bottom: calc(var(--spacing) * -9);
              padding-top: calc(var(--spacing) * 6);
              padding-bottom: calc(var(--spacing) * 1);
            }
          }
        }  
      }
    }

    </style>


<!-- end snippet -->
