# Stack Overflow Question 76579293 — Answers

- Question ID: 76579293
- Question title: How to properly replace value of an object in an array and sort it by that value
- Question URL: https://stackoverflow.com/questions/76579293/how-to-properly-replace-value-of-an-object-in-an-array-and-sort-it-by-that-value
- Question author: Boky
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76580781
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76579293/how-to-properly-replace-value-of-an-object-in-an-array-and-sort-it-by-that-value/76580781#76580781
- Question author: Boky

### Answer Markdown

If you want to sort even with equal priorities, then instead of considering priority, you need to examine the entire element. I have modified and commented your function accordingly. It is important to note that in this case, there should not be two completely identical elements in the array, although this could also be handled, but I did not address it now.

### Solution # 1

- Actually, it's not a perfect solution. A logical error occurs when there are elements of the same priority and they happen to be between the moved and target elements.

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    /**
     ** For Lodash Compatibility
     */
    const { map, orderBy } = _

    /**
     ** Function
     */
    const updatePriorities = (data, draggedItem, targetItem) => {
      const draggedItemPriority = draggedItem?.priority;
      const targetItemPriority = targetItem?.priority;

      if (draggedItemPriority === undefined || targetItemPriority === undefined || draggedItemPriority === null || targetItemPriority === null) {
        return data;
      }

      // Calculate priority of dragged elements on new place
      // - example draggedItemPriority = 3, targetItemPriority = 1
      //   then 3 priority moved before 1 as new 1
      //   and old 1 changed to 2
      //   so maxPriority = 2
      const maxPriority = Math.max(draggedItemPriority, targetItemPriority) - Math.abs(draggedItemPriority - targetItemPriority);

      const newData = map(data, (item) => {
        // Current item is dragged
        if (item === draggedItem) {
          return { ...item, priority: targetItemPriority };
        }
        // Current item is target (need +1 or -1)
        else if (item === targetItem) {
          const priorityOffset = targetItemPriority < draggedItemPriority || targetItemPriority === draggedItemPriority ? 1 : -1;
          return { ...item, priority: item.priority + priorityOffset };
        }
        // Priority of Current item greater than maxPriority (need +1)
        else if (item.priority >= maxPriority) {
          return { ...item, priority: item.priority + 1 };
        }
        return item;
      });
      
      // Order By Priority
      return orderBy(newData, 'priority');
    };

    /**
     ** Data
     */
    const mockedData = [
      { name: 'Item 0', priority: 0 },
      { name: 'Item 1', priority: 1 },
      { name: 'Item 2', priority: 1 },
      { name: 'Item 3', priority: 2 },
      { name: 'Item 4', priority: 3 },
      { name: 'Item 5', priority: 4 }
    ];
    const mockedDraggedItem1 = mockedData[2];
    const mockedTargetItem1 = mockedData[1];

    /**
     ** Test
     */
    console.log(updatePriorities(mockedData, mockedDraggedItem1, mockedTargetItem1))

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.21/lodash.min.js" integrity="sha512-WFN04846sdKMIP5LKNphMaWzU7YpMyCU245etK3g/2ARYbPK9Ub18eG+ljU96qKRCWh+quCY7yefSmlkQw1ANQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

<!-- end snippet -->


### Solution # 2

- Instead, I came up with a solution where **we adjust the priority of the element to be moved to a logically appropriate value**, so that it is placed in front of the target element (if moving forward) or behind the target element (if moving backward) - to achieve this, I simply add or subtract 0.5. **Then, using the `orderBy()` function, we sort the array and rearrange the priorities based on the indexes in the resulting array**.
- However, I disagree with sorting elements of similar priority because it assumes that we are displaying them based on their order in the array. Therefore, when dealing with similar elements, we can only sort them based on their index within the array.
- With this solution, you always recalculate the priority of the same elements, which may not be suitable for you. You can modify the logic of the map following orderBy if you want to maintain the priority of non-moved and non-target elements.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    /**
     ** For Lodash Compatibility
     */
    const { map, orderBy } = _

    /**
     ** Function
     */
    const updatePriorities = (data, draggedItem, targetItem) => {
      const draggedItemPriority = draggedItem?.priority
      const targetItemPriority = targetItem?.priority

      if (draggedItemPriority === undefined || targetItemPriority === undefined || draggedItemPriority === null || targetItemPriority === null) {
        return data
      }
      
      // Get index of draggedItem and targetItem (to can check when have same priorities)
      const draggedItemIndex = data.findIndex((item) => item === draggedItem)
      const targetItemIndex = data.findIndex((item) => item === targetItem)
      
      // Set new priority for draggedItem
      // - if draggedItem move to forward, then new priority greater than targetPriority
      //   - OR have same priorities and targetItemIndex greater than draggedItemIndex
      // - else draggedItem move to backward, so new prioirty smaller than targetPriority
      data[draggedItemIndex].priority = targetItemPriority > draggedItemPriority || (targetItemPriority === draggedItemPriority && targetItemIndex > draggedItemIndex)
        ? targetItemPriority + 0.5
        : targetItemPriority - 0.5
      
      // Order By Priority, and set new priority values by index
      return map(orderBy(data, 'priority'), (item, index) => {
        item.priority = index
        return item
      })
    }

    /**
     ** Data
     */
    const mockedData = [
      { name: 'Item 0', priority: 0 },
      { name: 'Item 1', priority: 1 },
      { name: 'Item 2', priority: 1 },
      { name: 'Item 3', priority: 2 },
      { name: 'Item 4', priority: 3 },
      { name: 'Item 5', priority: 4 }
    ]
    const mockedDraggedItem1 = mockedData[2]
    const mockedTargetItem1 = mockedData[1]

    /**
     ** Test
     */
    console.log(updatePriorities(mockedData, mockedDraggedItem1, mockedTargetItem1))

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.21/lodash.min.js" integrity="sha512-WFN04846sdKMIP5LKNphMaWzU7YpMyCU245etK3g/2ARYbPK9Ub18eG+ljU96qKRCWh+quCY7yefSmlkQw1ANQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

<!-- end snippet -->
