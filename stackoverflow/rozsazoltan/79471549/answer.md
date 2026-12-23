# Stack Overflow Question 79471549 — Answers

- Question ID: 79471549
- Question title: View Transition API: Tab Animation Scaling Issue
- Question URL: https://stackoverflow.com/questions/79471549/view-transition-api-tab-animation-scaling-issue
- Question author: Moorthy G
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79477453
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79471549/view-transition-api-tab-animation-scaling-issue/79477453#79477453
- Question author: Moorthy G

### Answer Markdown

The issue is caused by the fact that when switching the `.active` class, there is a brief moment when two `::after` elements exist, stacking on top of each other. The new one appears on top, while the old one is still fading out below. The solution is to ensure that at any given time, there is a maximum of one `::after` element.

I've reworked your code a bit and highlighted the key parts: switching tabs.

* I placed it in a `flex` container, which I believe is a cleaner solution compared to using `inline-block`.
* Instead of using `::after`, I introduced an indicator div, which can be moved within the tabs container.
    * That way, instead of multiple `::after`, there will always be just one indicator.
* I timed the animations so that the background color of `.tab.active` becomes transparent, and the text color turns white.
    * Due to the transparent background, the new background will be the indicator.
    * Instead of a transparent background, an animation pointing to the indicator's color works well too.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const tabs = document.querySelectorAll(".tab");
    const indicator = document.createElement("div");
    indicator.classList.add("tab-indicator");
    document.querySelector(".tabs").appendChild(indicator);

    function updateIndicator(activeTab) {
      const { left, width } = activeTab.getBoundingClientRect();
      const parentLeft = activeTab.parentElement.getBoundingClientRect().left;
      indicator.style.left = `${left - parentLeft}px`;
      indicator.style.width = `${width}px`;
    }

    // Add click event for tabs
    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelector(".tab.active")?.classList.remove("active");
        tab.classList.add("active");
        document.startViewTransition(() => updateIndicator(tab));
      });
    });

    // Activate first tab
    const firstTab = document.querySelector(".tab.active") || document.querySelector(".tab");
    updateIndicator(firstTab);

<!-- language: lang-css -->

    .tabs {
      position: relative;
      display: flex;
      flex-wrap: wrap;
    }

    .tab {
      flex: 1;
      padding: 10px;
      background-color: #f0f0f0;
      cursor: pointer;
      position: relative;
      text-align: center;
      transition: color 0.15s ease;
    }

    .tab:hover {
      background-color: #ddd;
    }

    .tab.active {
      color: #fff;
      background-color: transparent;
      transition: all 0.5s; /* not important */
      view-transition-name: active-tab;
    }

    .tab-indicator {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 100%;
      background-color: #007bff;
      z-index: -1;
      view-transition-name: tab-bg;
      transition: width 0.5s ease-in-out;
    }

<!-- language: lang-html -->

    <div class="tabs">
      <div class="tab active" data-tab="1">Introduction</div>
      <div class="tab" data-tab="2">Storytelling in a Small Village</div>
      <div class="tab" data-tab="3">Technology</div>
    </div>

<!-- end snippet -->

Implementing the example into your original code:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const tabs = document.querySelectorAll(".container > .tabs > .tab");
    const tabContents = document.querySelectorAll(".container > .tab-content > *");
    const indicator = document.createElement("div");
    indicator.classList.add("tab-indicator");
    document.querySelector(".tabs").appendChild(indicator);

    function updateIndicator(activeTab) {
      const { left, width } = activeTab.getBoundingClientRect();
      const parentLeft = activeTab.parentElement.getBoundingClientRect().left;
      indicator.style.left = `${left - parentLeft}px`;
      indicator.style.width = `${width}px`;
    }

    // Add click event for tabs
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        document.querySelector(".tab.active")?.classList.remove("active");
        tab.classList.add("active");
        document.startViewTransition(() => updateIndicator(tab));
        
        // Hide all tab contents and display the clicked one
        tabContents.forEach((tc, i) => {
          if (i === index) {
            tc.classList.add("active");
          } else {
            tc.classList.remove("active");
          }
        });
      });
    });

    // Activate first tab
    const firstTab = document.querySelector(".tab.active") || document.querySelector(".tab");
    updateIndicator(firstTab);
    tabContents[0]?.classList?.add("active");

<!-- language: lang-css -->

    body {
    	font-family: Arial, sans-serif;
    	background-color: #f0f0f0;
    	display: flex;
    	justify-content: center;
    	align-items: start;
    	height: 100vh;
    	margin: 2rem 0;
    }

    .container {
    	text-align: center;
    	background-color: #fff;
    	padding: 20px;
    	border-radius: 10px;
    	box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    	width: 100%;
    	max-width: 600px;
    }

    .tabs {
      position: relative;
      display: flex;
      flex-wrap: wrap;
      z-index: 1;
    }

    .tab {
      flex: 1;
      padding: 10px;
      background-color: #f0f0f0;
      cursor: pointer;
      position: relative;
      text-align: center;
      transition: color 0.15s ease;
    }

    .tab:hover {
      background-color: #ddd;
    }

    .tab.active {
      color: #fff;
      background-color: transparent;
      transition: all 0.5s; /* not important */
      view-transition-name: active-tab;
    }

    .tab-indicator {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 100%;
      background-color: #007bff;
      z-index: -1;
      view-transition-name: tab-bg;
      transition: width 0.5s ease-in-out;
    }

    .tab-content {
      padding: 20px;
    }

    .tab-content > * {
      display: none;
    }

    .tab-content > *.active {
      display: block;
    }

<!-- language: lang-html -->

    <div class="container">
      <div class="tabs">
        <div class="tab active" data-tab="1">Introduction</div>
        <div class="tab" data-tab="2">Storytelling in a Small Village</div>
        <div class="tab" data-tab="3">Technology</div>
      </div>
      <div class="tab-content">
        <div data-tab-content="1">
          <p>Lorem ipsum dolor sit amet.</p>
        </div>
        <div data-tab-content="2">
          <p>In a faraway land, there was a small village.</p>
        </div>
        <div data-tab-content="3">
          <p>Technology has transformed the world.</p>
        </div>
      </div>
    </div>

<!-- end snippet -->

Use indicator's background-color instead of transparent:

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const tabs = document.querySelectorAll(".container > .tabs > .tab");
    const tabContents = document.querySelectorAll(".container > .tab-content > *");
    const indicator = document.createElement("div");
    indicator.classList.add("tab-indicator");
    document.querySelector(".tabs").appendChild(indicator);

    function updateIndicator(activeTab) {
      const { left, width } = activeTab.getBoundingClientRect();
      const parentLeft = activeTab.parentElement.getBoundingClientRect().left;
      indicator.style.left = `${left - parentLeft}px`;
      indicator.style.width = `${width}px`;
    }

    // Add click event for tabs
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        document.querySelector(".tab.active")?.classList.remove("active");
        tab.classList.add("active");
        document.startViewTransition(() => updateIndicator(tab));
        
        // Hide all tab contents and display the clicked one
        tabContents.forEach((tc, i) => {
          if (i === index) {
            tc.classList.add("active");
          } else {
            tc.classList.remove("active");
          }
        });
      });
    });

    // Activate first tab
    const firstTab = document.querySelector(".tab.active") || document.querySelector(".tab");
    updateIndicator(firstTab);
    tabContents[0]?.classList?.add("active");

<!-- language: lang-css -->

    body {
    	font-family: Arial, sans-serif;
    	background-color: #f0f0f0;
    	display: flex;
    	justify-content: center;
    	align-items: start;
    	height: 100vh;
    	margin: 2rem 0;
    }

    .container {
    	text-align: center;
    	background-color: #fff;
    	padding: 20px;
    	border-radius: 10px;
    	box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    	width: 100%;
    	max-width: 600px;
    }

    .tabs {
      position: relative;
      display: flex;
      flex-wrap: wrap;
      z-index: 1;
    }

    .tab {
      flex: 1;
      padding: 10px;
      background-color: #f0f0f0;
      cursor: pointer;
      position: relative;
      text-align: center;
      transition: color 0.15s ease;
    }

    .tab:hover {
      background-color: #ddd;
    }

    .tab.active {
      color: #fff;
      background-color: #007bff; /* changed here */
      transition: all 0.35s; /* not important */
      view-transition-name: active-tab;
    }

    .tab-indicator {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 100%;
      background-color: #007bff;
      z-index: -1;
      view-transition-name: tab-bg;
      transition: width 0.5s ease-in-out;
    }

    .tab-content {
      padding: 20px;
    }

    .tab-content > * {
      display: none;
    }

    .tab-content > *.active {
      display: block;
    }

<!-- language: lang-html -->

    <div class="container">
      <div class="tabs">
        <div class="tab active" data-tab="1">Introduction</div>
        <div class="tab" data-tab="2">Storytelling in a Small Village</div>
        <div class="tab" data-tab="3">Technology</div>
      </div>
      <div class="tab-content">
        <div data-tab-content="1">
          <p>Lorem ipsum dolor sit amet.</p>
        </div>
        <div data-tab-content="2">
          <p>In a faraway land, there was a small village.</p>
        </div>
        <div data-tab-content="3">
          <p>Technology has transformed the world.</p>
        </div>
      </div>
    </div>

<!-- end snippet -->
