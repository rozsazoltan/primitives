# Stack Overflow Question 79570541 — Answers

- Question ID: 79570541
- Question title: How do I get a flex wrap element to shrink when it starts wrapping
- Question URL: https://stackoverflow.com/questions/79570541/how-do-i-get-a-flex-wrap-element-to-shrink-when-it-starts-wrapping
- Question author: basarat
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79570636
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79570541/how-do-i-get-a-flex-wrap-element-to-shrink-when-it-starts-wrapping/79570636#79570636
- Question author: basarat

### Answer Markdown

Although [Wongjn's container solution](https://stackoverflow.com/a/79570560/15167500) is much more refined, I'm leaving this JS version here as well.

The only advantage of this solution is that it's dynamic; however, it runs on every load, which might not be the most efficient approach.

[![Example of how flex automatically takes the width of the longest row][1]][1]

You can determine the width of the longest row by first measuring the current width of the flex container. Then, start adding up the widths of the items (plus the gap) until the total becomes greater than the measured flex width. If adding the next item causes the total width to exceed the current flex width, that means flex-wrap has visually kicked in and a new row has started; so you've found the first row.

You then find the widest such row (in cases where item widths vary, the longest row might not be the first), and set that value as the fixed width of the flex container.

To re-measure accurately, you need to temporarily clear the width property of the flex container. Because the script runs so fast, this shouldn't cause any flickering for visitors. It's not the cleanest solution, but I'm leaving it here just as a curiosity.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    function AutoWidthFlexWrapper(container) {
      if (!container) return

      function getParentWidth() {
        return container.parentElement.getBoundingClientRect().width
      }

      function handleResize() {
        const items = Array.from(container.children)
        if (items.length === 0) return

        container.style.width = '' // Reset width to get natural wrapping
        const parentWidth = getParentWidth()
        const gap = parseFloat(getComputedStyle(container).gap) || 0

        let rowWidths = []
        let currentRowWidth = 0
        let remainingWidth = parentWidth
        let itemsInRow = 0

        items.forEach((item, i) => {
          const itemWidth = item.getBoundingClientRect().width
          const extraGap = itemsInRow > 0 ? gap : 0
          
          // If the next item (plus the required gap) added to the current total width exceeds the container's width, we've found the end of the first row
          if (currentRowWidth + itemWidth + extraGap > parentWidth) {
            rowWidths.push(currentRowWidth)
            currentRowWidth = itemWidth
            itemsInRow = 1
          }
          // Otherwise, it still fits within the current row
          else {
            currentRowWidth += itemWidth + extraGap
            itemsInRow++
          }
        })

        // Push last row
        if (itemsInRow > 0) {
          rowWidths.push(currentRowWidth)
        }

        // Finding the longest row/width 
        const maxRowWidth = Math.max(...rowWidths)
        container.style.width = `${maxRowWidth}px`
        container.style.maxWidth = '100%' // prevent overflow
      }

      // Resize Observer
      const resizeObserver = new ResizeObserver(handleResize)
      resizeObserver.observe(container)
      resizeObserver.observe(container.parentElement)
      // Event Listener
      window.addEventListener('resize', handleResize)
      // First init
      handleResize()

      // Return cleanup function
      return function cleanup() {
        resizeObserver.disconnect()
        window.removeEventListener('resize', handleResize)
      }
    }

    // Auto-init
    document.querySelectorAll('[data-auto-flex]').forEach((el) => {
      const cleanup = AutoWidthFlexWrapper(el)
      // cleanup() // can stop resize-observer and event-listener
    })

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <div class="flex min-h-screen flex-col gap-4 items-center justify-center bg-black">
      <div class="inline-flex flex-wrap justify-center gap-2 bg-gray-600" data-auto-flex>
        <div class="h-20 w-72 bg-white"></div>
        <div class="h-20 w-72 bg-white"></div>
        <div class="h-20 w-72 bg-white"></div>
      </div>
      
      <!-- here, the first row isn't necessarily the widest by default -->
      <div class="inline-flex flex-wrap justify-center gap-2 bg-gray-600" data-auto-flex>
        <div class="h-20 w-102 bg-green-200"></div>
        <div class="h-20 w-56 bg-green-300"></div>
        <div class="h-20 w-56 bg-green-300"></div>
        <div class="h-20 w-56 bg-green-300"></div>
        <div class="h-20 w-56 bg-green-300"></div>
        <div class="h-20 w-56 bg-green-300"></div>
        <div class="h-20 w-102 bg-green-200"></div>
      </div>
    </div>

<!-- end snippet -->


  [1]: https://i.sstatic.net/jpwmhUFd.gif
