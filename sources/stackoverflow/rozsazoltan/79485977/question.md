# Stack Overflow Question 79485977

- Question ID: 79485977
- Title: Puppeteer not injecting pageNumbers and totalPages using TailwindCSS
- URL: https://stackoverflow.com/questions/79485977/puppeteer-not-injecting-pagenumbers-and-totalpages-using-tailwindcss
- Question author: Mamabologtub
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a TailwindCSS footer. I am trying to use the classes to inject `pageNumber` and `TotalPages` on a pdf printed, but I am not getting it right.

I have the Puppeteer API created it display the Vuetify footer correctly but this TailwindCSS one is not displaying.

TailwindCSS footer:
```html
<template>
  <div id="footer-template">
    <div
      class="hidden"
      :id="puppeterId">
      <footer class="border-t">
        <p class="text-xs text-center">
          <span class="pageNumber font-bold text-blue-500" />/<span class="totalPages font-bold text-blue-500" />
        </p>
      </footer>
    </div>
    <footer
      class="w-full mx-auto my-0 p-[22px] flex justify-between"
    >
      <p class="font-sans box-border text-[#003a63] text-[7px]">
        <span class="pageNumber font-bold text-blue-500" />/<span class="totalPages font-bold text-blue-500" />
      </p>
    </footer>
  </div>
</template>

<script setup>
import {
  onMounted,
  toRef,
} from 'vue';

import convertHtmlToImage from '@/utils/convertHtmlToImage';

const props = defineProps({
  puppeterId: {
    required: true,
    type: String,
  },
});

const localId = toRef(props, 'puppeterId');

onMounted(async () => {
  try {
    await convertHtmlToImage({
      sourceSelector: '#footer-template footer',
      targetSelector: `#${localId.value}`,
    });
    const headerAndFooter = document.querySelector('#footer-template footer');
    headerAndFooter.classList.add('hidden');
  } catch (error) {
    console.error('oops, something went wrong');
    console.error(error);
  }
});
</script>
```

Vuetify footer: 
```html
<template>
  <div id="footer-template">
    <footer>
      <p style="font-size: 10px;">Copyright {{ currentYear }} &copy; | My Business (Pty) Ltd</p>
    </footer>
    <div
      class="d-none"
      :id="puppeterId"
    >
      <footer
        style="
        width: 100%;
        margin: 0 auto;
        padding: 0 22px;
        display: flex;
        justify-content: space-between;"
      >
        <div id="copyright-svg-wrapper" style="margin-top: 6px;" />
        <p
          style="
         font-family: sans-serif;
         box-sizing: border-box !important;
         color: #003a63;
         font-size: 7px;"
        >
          <span class="pageNumber" />/<span class="totalPages" style="font-weight: bold;" />
        </p>
      </footer>
    </div>
  </div>
</template>

<script setup>
import convertHtmlToImage from '@/convertHtmlToImage';
import { computed, onMounted, toRef } from 'vue';

const props = defineProps({
  puppeterId: {
    required: true,
    type: String,
  },
});
const currentYear = computed(() => new Date().getFullYear());

const localId = toRef(props, 'puppeterId');

onMounted(async () => {
  try {
    await convertHtmlToImage({
      sourceSelector: '#footer-template footer',
      targetSelector: `#${localId.value} #copyright-svg-wrapper`,
    });
    const headerandFooter = document.querySelector('#footer-template footer');
    headerandFooter.classList.add('d-none');
  } catch (error) {
    console.error('oops, somthing went wrong');
    console.error(error);
  }
});

</script>
```
