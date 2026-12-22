# Stack Overflow Question 78329775 — Answers

- Question ID: 78329775
- Question title: CSS sliding animation not sliding in the whole way
- Question URL: https://stackoverflow.com/questions/78329775/css-sliding-animation-not-sliding-in-the-whole-way
- Question author: Isak Grönlund
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78329813
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78329775/css-sliding-animation-not-sliding-in-the-whole-way/78329813#78329813
- Question author: Isak Grönlund

### Answer Markdown

If add the `.open` class, you also need to display the div with the style `display: block`.

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    function showCustomization() {
      document.querySelector('.customization-tab').classList.add('open');
    }

    function hideCustomization() {
      document.querySelector('.customization-tab').classList.remove('open');
    }

<!-- language: lang-css -->

    .customization-tab {
      display: none;
      width: 200px;
      height: 200px;
      background-color: #f2f2f2;
      padding: 20px;
      border-radius: 5px;
      position: fixed;
      top: 0;
      right: -10%;
    }

    .customization-tab.open {
      display: block; /* added */
      animation: slideIn 2s forwards;
      right: 0;
      margin-right: 15px;
    }

    @keyframes slideIn {
      from {
        transform: translateX(100%);
      }
      to {
        transform: translateX(0%);
      }
    }

<!-- language: lang-html -->

    <button onclick="showCustomization()">Show Customization</button>
    <button onclick="hideCustomization()">Hide Customization</button>
    <div class="customization-tab">Customization Content</div>

<!-- end snippet -->


The only drawback of display property is that it cannot be animated to disappear.

[Transitions on the CSS display property](https://stackoverflow.com/a/6943704/15167500) - Stack Overflow answer

If preserving the animation during disappearance is important, you can use alternative settings instead of display.

You don't need keyframes, as the change in the right property can also be animated.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    function showCustomization() {
      document.querySelector('.customization-tab').classList.add('open');
    }

    function hideCustomization() {
      document.querySelector('.customization-tab').classList.remove('open');
    }

<!-- language: lang-css -->

    .customization-tab {
      /* display: none; removed */
      
      visibility: hidden; /* added */
      opacity: 0; /* added */
      transition: visibility 0.5s, opacity 0.5s linear, right 0.5s linear; /* added (animation) */
      
      width: 200px;
      height: 200px;
      background-color: #f2f2f2;
      padding: 20px;
      border-radius: 5px;
      position: fixed;
      top: 0;
      right: -10%;
    }

    .customization-tab.open {
      visibility: visible; /* added */
      opacity: 1; /* added */
      
      right: 0;
      margin-right: 15px;
    }

<!-- language: lang-html -->

    <button onclick="showCustomization()">Show Customization</button>
    <button onclick="hideCustomization()">Hide Customization</button>
    <div class="customization-tab">Customization Content</div>

<!-- end snippet -->

It's possible to achieve the animation using only the animation property, in which case CSS changes are automatically animated. 
So, the animation will also be affected by JavaScript manipulation.

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    function showCustomization() {
      const customizationTab = document.querySelector('.customization-tab');
      customizationTab.style.visibility = 'visible';
      customizationTab.style.opacity = '1';
      customizationTab.style.right = '0';
    }

    function hideCustomization() {
      const customizationTab = document.querySelector('.customization-tab');
      customizationTab.style.visibility = 'hidden';
      customizationTab.style.opacity = '0';
      customizationTab.style.right = '-10%';
    }

<!-- language: lang-css -->

    .customization-tab {
      /* display: none; removed */
      
      visibility: hidden; /* added */
      opacity: 0; /* added */
      transition: visibility 0.5s, opacity 0.5s linear, right 0.5s linear; /* added (animation) */
      
      width: 200px;
      height: 200px;
      background-color: #f2f2f2;
      padding: 20px;
      border-radius: 5px;
      position: fixed;
      top: 0;
      right: -10%;
    }

<!-- language: lang-html -->

    <button onclick="showCustomization()">Show Customization</button>
    <button onclick="hideCustomization()">Hide Customization</button>
    <div class="customization-tab">Customization Content</div>

<!-- end snippet -->
