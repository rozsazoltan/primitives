# Stack Overflow Question 79718853

- Question ID: 79718853
- Title: Tailwind 3 not recognizing width/height rules when elements are loaded dynamically
- URL: https://stackoverflow.com/questions/79718853/tailwind-3-not-recognizing-width-height-rules-when-elements-are-loaded-dynamical
- Question author: BoundForGlory
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a Vue 3 application using Tailwind 3. If I have an element directly on the page, the sizing rules are applied without issues. Here's a vue file to illustrate:

      <div class="w-48 h-[200px] bg-blue-500">
        <div>I was resized</div>
      </div>

The rules "w-48" and "h-[200px]" were applied successfully. Now here is my issue. If I put this exact code in an external file like typescript or json or load from a database, only the sizing rules are being ignored. Here's a snippet components.json file:

         [
            {
              id:1,
              html_code: `<div class="w-48 h-[200px] bg-blue-500"><div>I was resized</div></div>`
            }
          ]

Here's how I load it in my vue file (condensed for brevity's sake):

    <script setup>
    import componentsArray from './components.json'
    </script>
         <template v-for="component in componentsArray" :key="component.id">
            <div
              v-if="component.html_code"
              v-html="component.html_code"
            ></div>
          </template>

All components in the array are displayed on the page and all Tailwind rules are applied except the ones that have to do with sizing ("w-48" and "h-[200px]").

This is my tailwind.config.js:

      export default {
        mode: 'jit',
        important: true,
        content: [
          './src/**/*.{vue,js,ts,jsx,tsx,json,html}',
          './public/json/**/*.json',
          './public/**/*.html',
        ],......

This also happens when I load components from the database. Why is Tailwind not recognizing its sizing rules but all the other ones when an element is loaded dynmically and how do I fix it? Thanks

 
