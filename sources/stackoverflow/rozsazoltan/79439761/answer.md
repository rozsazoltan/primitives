# Stack Overflow Question 79439761 — Answers

- Question ID: 79439761
- Question title: Why is a third image briefly shown during flip animation in Vue.js?
- Question URL: https://stackoverflow.com/questions/79439761/why-is-a-third-image-briefly-shown-during-flip-animation-in-vue-js
- Question author: mathbreaker
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79439820
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79439761/why-is-a-third-image-briefly-shown-during-flip-animation-in-vue-js/79439820#79439820
- Question author: mathbreaker

### Answer Markdown

Just hide the `.flip-page` elements that are neither `.active` nor `.turnedLeft`, like this:

```css
.flip-page:not(.active):not(.turnedLeft) {
  opacity: 0;
}
```

* [`:not` CSS pseudo-class](https://developer.mozilla.org/en-US/docs/Web/CSS/:not) - MDN Docs

Or simply put, the same:

```css
.flip-page:not(.active, .turnedLeft) {
  opacity: 0;
}
```

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const { createApp, ref, onMounted } = Vue;

    createApp({
      setup() {
        const images = ref([
          "https://picsum.photos/260/260?1",
          "https://picsum.photos/260/260?2",
          "https://picsum.photos/260/260?3",
          "https://picsum.photos/260/260?4",
        ]); // Example images listed instead of loading for CDN Example

        const currentIndex = ref(0);
        const previousIndex = ref(null); // Track the last image for smooth transition

        const getRandomIndex = () => {
          if (images.value.length <= 1) return 0;

          let newIndex;
          do {
            newIndex = Math.floor(Math.random() * images.value.length);
          } while (newIndex === currentIndex.value); // Avoid immediate repetition

          return newIndex;
        };

        const nextSlide = () => {
          previousIndex.value = currentIndex.value; // Store the previous image index
          currentIndex.value = getRandomIndex(); // Get a new random image
        };

        onMounted(() => {
          setInterval(nextSlide, 3000); // Flip every 6 seconds (changed to 3s for test)
        });

        return { images, currentIndex, previousIndex };
      }
    }).mount("#app");

<!-- language: lang-css -->

    .start-screen {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }

    /* Container for the flip effect */
    .container {
      width: 260px;
      height: 260px;
      position: relative;
      perspective: 800px;
    }

    /* Stacked images */
    #card {
      width: 100%;
      height: 100%;
      position: absolute;
    }

    /* Flip animation for each page */
    .flip-page {
      width: 100%;
      height: 100%;
      position: absolute;
      background-size: cover;
      background-position: center;
      border-radius: 10px;
      backface-visibility: hidden;
      transition: transform 3s;
      transform: rotateY(180deg);
    }
    .flip-page:not(.active, .turnedLeft) {
      opacity: 0;
    }

    /* Flip the active page forward */
    .active {
      transform: rotateY(0deg);
      z-index: 2;
    }

    /* Only show the most recent previous page */
    .turnedLeft {
      transform: rotateY(-180deg);
      z-index: 1;
    }

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/vue/3.5.4/vue.global.prod.js"></script>

    <div id="app">
      <div class="start-screen">
        <div class="container">
          <div id="card">
            <div
              v-for="(image, index) in images"
              :key="index"
              :class="['flip-page', { active: index === currentIndex, turnedLeft: index === previousIndex }]"
              :style="{ backgroundImage: `url(${image})` }"
            ></div>
          </div>
        </div>
      </div>
    </div>

<!-- end snippet -->
