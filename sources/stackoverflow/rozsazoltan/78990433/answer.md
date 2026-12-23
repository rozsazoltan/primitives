# Stack Overflow Question 78990433 — Answers

- Question ID: 78990433
- Question title: How to center items in carousel slider?
- Question URL: https://stackoverflow.com/questions/78990433/how-to-center-items-in-carousel-slider
- Question author: jit
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78990469
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78990433/how-to-center-items-in-carousel-slider/78990469#78990469
- Question author: jit

### Answer Markdown

It's commendable that you're writing the carousel element yourself. I see that you're using the CSS `transform` property to shift the elements from their original positions. If you calculate with better values here, your element will be centered.

```js
// Changed 75 / 3 to 100 / 3
slider.style.transform = `translateX(-${(currentIndex - 1) * (100 / 3)}%)`;
```

An element needs to take up one-third of 100% (33.33 %), so you will shift it by exactly that amount (depending on the index of the element).
The 75% here seems a bit unexplained to me as a starting value.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const slider = document.querySelector('.flag-slider');
    const flags = document.querySelectorAll('.flag');
    let currentIndex = 2; // Middle flag

    function updateFlags() {
      flags.forEach((flag, index) => {
        flag.classList.remove('active');
        if (index === currentIndex - 1) {
          flag.classList.add('active');
        }
      });
    }

    function slideFlags() {
      // Slide to the left
      slider.style.transform = `translateX(-${(currentIndex - 1) * (100 / 3)}%)`;

      currentIndex++;

      if (currentIndex > flags.length) {
        console.log('reset');
        currentIndex = 2;
        slider.style.transform = `translateX(0%)`;
      }

      updateFlags();
    }

    // Initial flag setup
    updateFlags();

    // Auto-slide every 2 seconds
    setInterval(slideFlags, 2000);

<!-- language: lang-css -->

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: Arial, sans-serif;
      background-color: #f0f0f0;
    }

    .countries {
      display: flex;
      flex-direction: column;
      justify-content: center;
      width: 300px;
      padding: 20px;
    }

    .slider-container {
      width: 100%;
      margin: 50px auto;
      overflow: hidden;
      position: relative;
    }

    .flag-slider {
      display: flex;
      transition: transform 0.5s ease-in-out;
    }

    .flag,
    .last_flag {
      width: 33.33%;
      padding: 10px;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: transform 0.5s ease-in-out, opacity 0.5s ease-in-out;
    }

    .flag img {
      width: 100%;
      object-fit: contain;
    }

    .flag.active {
      transform: scale(1.2);
    }

<!-- language: lang-html -->

    <div class="countries">
      <div class="slider-container">
        <div class="flag-slider">
          <img class="flag" src="https://picsum.photos/200?1" alt="Australia">
          <img class="flag" src="https://picsum.photos/200?2" alt="Austria">
          <img class="flag" src="https://picsum.photos/200?3" alt="Brazil">
          <img class="flag" src="https://picsum.photos/200?4" alt="Canada">
          <img class="flag" src="https://picsum.photos/200?5" alt="France">
          <img class="flag" src="https://picsum.photos/200?6" alt="Germany">
          <img class="flag" src="https://picsum.photos/200?7" alt="India">
          <img class="flag" src="https://picsum.photos/200?8" alt="Mexico">
          <img class="flag" src="https://picsum.photos/200?9" alt="Philippines">
          <img class="flag" src="https://picsum.photos/200?10" alt="South Africa">
          <img class="flag" src="https://picsum.photos/200?11" alt="Egypt">
          <img class="flag" src="https://picsum.photos/200?12" alt="UK">
          <img class="flag" src="https://picsum.photos/200?13" alt="USA">
          <img class="flag" src="https://picsum.photos/200?14" alt="Venezuela">
          <img class="flag" src="https://picsum.photos/200?15" alt="Australia">
          <img class="last_flag" src="https://picsum.photos/200?16" alt="Austria">
        </div>
      </div>
      <span>Different countries</span>
    </div>

<!-- end snippet -->
