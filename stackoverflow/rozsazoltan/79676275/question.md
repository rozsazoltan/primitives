# Stack Overflow Question 79676275

- Question ID: 79676275
- Title: Create layout boxes HTML and CSS
- URL: https://stackoverflow.com/questions/79676275/create-layout-boxes-html-and-css
- Question author: Henrique
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How do I create this layout using HTML and CSS? I've tried several ways and I can't seem to fit the components together.

![example](https://i.sstatic.net/TMFAlC5J.png)

Below is what I tried to do.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div
      class="flex flex-col md:flex-row gap-12 justify-center items-stretch"
    >
      <div class="relative max-w-sm w-full self-start">
        <div class="absolute -top-9 -left-2 z-0">
          <span
            class="bg-olive-green text-bluish-green text:base md:text-3xl font-bold px-4 pt-2 pb-6"
          >
            Missão
          </span>
        </div>
        <div
          class="relative z-10 border-2 border-orange-vibrant rounded-[40px] p-8"
        >
          <p class="text-lg italic text-light-gray">
            Desenvolver formulações bioativas personalizadas que promovem
            produtos mais saudáveis, seguros e alinhados às demandas atuais
          </p>
        </div>
      </div>

      <div class="relative max-w-sm w-full md:-mt-8 self-end">
        <div class="absolute bottom-0 left-1/2 -translate-x-1/2 z-0">
          <span
            class="bg-green-700 text-white font-bold px-4 py-1 rounded-tl-[12px] rounded-tr-[12px]"
          >
            Visão
          </span>
        </div>
        <div
          class="relative z-10 border-2 border-orange-vibrant rounded-[30px] p-6 pb-10"
        >
          <p class="text-sm italic text-center">
            Ser referência em soluções naturais e sustentáveis para a
            conservação alimentar no Brasil
          </p>
        </div>
      </div>

      <div class="relative max-w-sm w-full self-start">
        <div class="absolute top-0 left-0 z-0">
          <span
            class="bg-green-700 text-white font-bold px-4 py-1 rounded-tl-[12px] rounded-br-[12px]"
          >
            Valores
          </span>
        </div>
        <div
          class="relative z-10 border-2 border-orange-vibrant rounded-[30px] p-6 pt-10"
        >
          <p class="text-sm italic leading-relaxed">
            Inovação responsável;<br />
            Transparência;<br />
            Atuação colaborativa e inclusiva;<br />
            Segurança alimentar e Sustentabilidade
          </p>
        </div>
      </div>
    </div>

<!-- end snippet -->

I can't get to the final result. I don't know how to get to this example layout.
