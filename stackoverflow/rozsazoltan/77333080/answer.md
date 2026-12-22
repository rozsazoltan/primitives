# Stack Overflow Question 77333080 — Answers

- Question ID: 77333080
- Question title: flashlight effect with custom cursor img
- Question URL: https://stackoverflow.com/questions/77333080/flashlight-effect-with-custom-cursor-img
- Question author: Adrian
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77341394
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77333080/flashlight-effect-with-custom-cursor-img/77341394#77341394
- Question author: Adrian

### Answer Markdown

First, you need a container on which you want to apply the flashlight effect. After that, a specific HTML structure must be implemented within the container, which, with the appropriate CSS styling, creates the "flashlight" effect. The movement of this HTML structure based on mouse events can be achieved with JavaScript. I've prepared two examples for you.

### Solution # 1 (Local: Detecting mouse movement within the container)

Each container here is equipped with its own event listener. If we move the cursor out of the container, the "flashlight" effect disappears, and it appears when the cursor is moved inside.

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    function addFlashlightHTMLElementsTo(container) {
      const darknessDiv = document.createElement('div')
      darknessDiv.classList.add('darkness')
      const lightDiv = document.createElement('div')
      lightDiv.classList.add('light')
      const shadowDiv = document.createElement('div')
      shadowDiv.classList.add('shadow')

      lightDiv.appendChild(shadowDiv)
      darknessDiv.appendChild(lightDiv)
      container.appendChild(darknessDiv)
    }

    function setFlashlightTo(container) {
      addFlashlightHTMLElementsTo(container)
      const light = container.querySelector('.light')  
      
      const containerLeft = container.getBoundingClientRect().left
      const containerTop = container.getBoundingClientRect().top
      function update(e) {
        const scrollLeft = document.documentElement.scrollLeft
        const x = (e.clientX || 0) + scrollLeft - containerLeft
        const scrollTop = document.documentElement.scrollTop
        const y = (e.clientY || 0) + scrollTop - containerTop

        light.style.left = x + 'px'
        light.style.top = y + 'px'
      }

      container.addEventListener('mousemove', update)
      container.addEventListener('touchmove', update)
      
      light.style.background = '#000'
      container.addEventListener('mouseenter', function () {
        light.style.background = 'transparent'
      })
      container.addEventListener('mouseleave', function () {
        light.style.background = '#000'
      })
    }

    document.addEventListener('DOMContentLoaded', function () {
      const flashlightContainers = document.querySelectorAll('[flashlighted]')
      
      flashlightContainers.forEach((container) => {
        setFlashlightTo(container)
      })
    })

<!-- language: lang-css -->

    .container {
      height: 300px;
      width: 400px;
      position: relative;
      overflow: hidden;
      margin: 10px 0;
    }

    .container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .darkness {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 1;
    }

    .light {
      position: absolute;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      box-shadow: 0 0 0 400vw rgba(0, 0, 0, 0.99);
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      transition: all 0.1s;
    }

    .shadow {
      display: block;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      box-shadow: inset 4px 0 37px 53px rgba(0, 0, 0, 0.9);
    }

<!-- language: lang-html -->

    <div class="container" flashlighted>
      <img src="https://picsum.photos/400/300" />
    </div>

    <div class="container" flashlighted>
      <img src="https://picsum.photos/400/300" />
    </div>

    <div class="container" flashlighted>
      <h1>Lorem Ipsum</h1>
      <h3>Lorem ipsum dolor sit amet</h3>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    </div>

    <div class="container" flashlighted>
      <h1>Lorem Ipsum</h1>
      <h3>Lorem ipsum dolor sit amet</h3>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    </div>

<!-- end snippet -->

### Solution # 2 (Global: Detecting mouse movement within the `document.body`)

In this case, we are monitoring cursor movement across the entire page just once. We no longer track it for each container because it's not necessary. There's no need to monitor the body scrolling here because we are tracking cursor movement throughout the entire body, so its position determination already includes it.

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    function addFlashlightHTMLElementsTo(container) {
      const darknessDiv = document.createElement('div')
      darknessDiv.classList.add('darkness')
      const lightDiv = document.createElement('div')
      lightDiv.classList.add('light')
      const shadowDiv = document.createElement('div')
      shadowDiv.classList.add('shadow')

      lightDiv.appendChild(shadowDiv)
      darknessDiv.appendChild(lightDiv)
      container.appendChild(darknessDiv)
    }

    document.addEventListener('DOMContentLoaded', function () {
      const flashlightContainers = document.querySelectorAll('[flashlighted]')
      
      flashlightContainers.forEach((container) => {
        addFlashlightHTMLElementsTo(container)
      })
      
      function update(e) {
        flashlightContainers.forEach((container) => {
          const light = container.querySelector('.light')
          
          const containerLeft = container.getBoundingClientRect().left
          const containerTop = container.getBoundingClientRect().top

          const x = (e.clientX || 0) - containerLeft
          const y = (e.clientY || 0) - containerTop

          light.style.left = x + 'px'
          light.style.top = y + 'px'
        })
      }

      document.addEventListener('mousemove', update)
      document.addEventListener('touchmove', update)
    })

<!-- language: lang-css -->

    .container {
      height: 300px;
      width: 400px;
      position: relative;
      overflow: hidden;
      margin: 10px 0;
    }

    .container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .darkness {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 1;
    }

    .light {
      position: absolute;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      box-shadow: 0 0 0 400vw rgba(0, 0, 0, 0.99);
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      transition: all 0.1s;
    }

    .shadow {
      display: block;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      box-shadow: inset 4px 0 37px 53px rgba(0, 0, 0, 0.9);
    }

<!-- language: lang-html -->

    <div class="container" flashlighted>
      <img src="https://picsum.photos/400/300" />
    </div>

    <div class="container" flashlighted>
      <img src="https://picsum.photos/400/300" />
    </div>

    <div class="container" flashlighted>
      <h1>Lorem Ipsum</h1>
      <h3>Lorem ipsum dolor sit amet</h3>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    </div>

    <div class="container" flashlighted>
      <h1>Lorem Ipsum</h1>
      <h3>Lorem ipsum dolor sit amet</h3>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    </div>

<!-- end snippet -->
