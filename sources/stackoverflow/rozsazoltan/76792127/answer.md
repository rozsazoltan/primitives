# Stack Overflow Question 76792127 — Answers

- Question ID: 76792127
- Question title: Creating a Fortune Wheel with Decelerating Spin
- Question URL: https://stackoverflow.com/questions/76792127/creating-a-fortune-wheel-with-decelerating-spin
- Question author: HJH
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76792598
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76792127/creating-a-fortune-wheel-with-decelerating-spin/76792598#76792598
- Question author: HJH

### Answer Markdown

### Structure

##### Wheel and Numbers

The wheel was made by taking the `.circle` class and dividing it into 8 equal triangles using a `conic-gradient()` as the background. I then placed 8 `span` elements (numbered) inside the `.circle` div. Depending on the number, set the exact position in `.circle` span CSS and rotate value to make it face the center of the circle (this way, the winning span value is always readable).

##### Arrow

Above the circle, I put a down arrow. This arrow has a key role in defining the winning element.

### Spinning

##### Start

A random starting point is set, after which the circle is span for some given time. I can make it rotate at different speeds by adjusting the CSS and can also control the time of rotation so that it does not rotate at a constant speed. I always set transition-duration as well as calculated random rotate.

##### End

I then use `setTimeout` to stop the spin after the seconds that are passed in from the input field. After that, I determine which `span` element is closest to the arrow and pass in what will be our winning element so as to display its value.

### Code


<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // Function to get a current rotation
    // Source: https://stackoverflow.com/a/54492696/15167500
    function getCurrentRotation(el) {
      var st = window.getComputedStyle(el, null);
      var tm = st.getPropertyValue("-webkit-transform") ||
               st.getPropertyValue("-moz-transform") ||
               st.getPropertyValue("-ms-transform") ||
               st.getPropertyValue("-o-transform") ||
               st.getPropertyValue("transform") ||
               "none";
      if (tm != "none") {
        var values = tm.split('(')[1].split(')')[0].split(',');
        /*
        a = values[0];
        b = values[1];
        angle = Math.round(Math.atan2(b,a) * (180/Math.PI));
        */
        //return Math.round(Math.atan2(values[1],values[0]) * (180/Math.PI)); //this would return negative values the OP doesn't wants so it got commented and the next lines of code added
        var angle = Math.round(Math.atan2(values[1],values[0]) * (180/Math.PI));
        return (angle < 0 ? angle + 360 : angle); //adding 360 degrees here when angle < 0 is equivalent to adding (2 * Math.PI) radians before
      }
      
      return 0;
    }

    // Function to get a random rotation between 0 and 360 degrees
    function getRandomRotation() {
      return Math.random() * 360;
    }

    // Function to get a rotation to .circle span
    function getRotationToSpan(number) {
      return 360 / 8 * Math.abs(number - 7);
    }

    // Create Spin to Element
    const useSpin = (container) => {
      const circle = container.querySelector('.circle');
      // from the test, I change the starting rotation from 0
      // default start number 7, now I set start number to Random(1, 7)
      const randomStartNumber = Math.floor(Math.random() * 7) + 1; // between 1 and 7
      circle.style.transform = `rotate(${getRotationToSpan(randomStartNumber)}deg)`;
      
      const arrow = container.querySelector('.arrow');

      let latestRotation = getCurrentRotation(circle);
      
      // Function to handle the spinning animation
      function spin(button = undefined) {
        // Config
        const direction = 1; // 1 (left) or -1 (right)
        const duration = 10;
        const fakeSpinCount = 4;

        // Calculate rotation degree
        const randomRotation = getRandomRotation();
        const fakeSpinRotation = fakeSpinCount * 360;
        const nextRotation = (randomRotation + fakeSpinRotation) * direction;
        latestRotation += nextRotation;

        // If spin() call with HTML.Element, set disabled status
        if (button) {
          button.disabled = 'disabled';
        }

        // Set animation to circle; Start spin by rotate()
        circle.style.transition = `transform ${duration}s cubic-bezier(0.25, 0.1, 0.25, 1)`;
        circle.style.transform = `rotate(${latestRotation}deg)`;

        // Wait, while transform is running (duration)
        setTimeout(() => {
          // Remove animation from circle
          circle.style.transition = '';
          
          // If spin() call with HTML.Element, remove disabled status
          if (button) {
            button.removeAttribute('disabled');
          }

          // Calculate the closest number to the arrow's rotation
          const spans = circle.querySelectorAll('span');
          const arrowRotation = -arrow.getBoundingClientRect().top + latestRotation;
          let minDifference = Infinity;
          let closestNumber;

          spans.forEach((span) => {
            const spanRotation = -span.getBoundingClientRect().top + latestRotation;
            const difference = Math.abs(spanRotation - arrowRotation);
            if (difference < minDifference) {
              minDifference = difference;
              closestNumber = span.textContent;
            }
          });

          console.log('Closest number:', closestNumber);
        }, duration * 1000);
      }
      
      return {
        spin,
      }
    }

    const { spin } = useSpin(document.querySelector('.spin-container'));

<!-- language: lang-css -->

    .spin-container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }

    .circle {
      position: relative;
      width: 200px;
      height: 200px;
      border-radius: 50%;
      background: conic-gradient(from -22.5deg, #4ab2e5 0, #4ab2e5 12.5%, #001b66 12.5%, #001b66 25%, #4ab2e5 25%, #4ab2e5 37.5%, #001b66 37.5%, #001b66 50%, #4ab2e5 50%, #4ab2e5 62.5%, #001b66 62.5%, #001b66 75%, #4ab2e5 75%, #4ab2e5 87.5%, #001b66 87.5%, #001b66 100%);
      font-size: 24px;
      color: #ffffff;
    }

    .circle span {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 1.5em;
      height: 1.5em;
      line-height: 1.5em;
      text-align: center;
      border-radius: 50%;
      transform: translate(-50%, -50%) rotate(calc(45deg * var(--n))) translate(80px) rotate(90deg);
    }

    .circle span:nth-child(odd) {
      background-color: #4ab2e5;
    }

    .circle span:nth-child(even) {
      background-color: #001b66;
    }

    .arrow {
      width: 0;
      height: 0;
      border: 15px solid transparent;
      border-top-color: #000;
    }

    .prize {
      font-size: 16px;
      font-weight: bold;
      color: #000;
    }

<!-- language: lang-html -->

    <button onclick="spin(this)">SPIN</button>

    <div class="spin-container">
      <div class="prize">Prize</div>
      <div class="arrow"></div>

      <div class="circle">
        <span style="--n: 0;">1</span>
        <span style="--n: 1;">2</span>
        <span style="--n: 2;">3</span>
        <span style="--n: 3;">4</span>
        <span style="--n: 4;">5</span>
        <span style="--n: 5;">6</span>
        <span style="--n: 6;">7</span>
        <span style="--n: 7;">8</span>
      </div>
    </div>

<!-- end snippet -->
