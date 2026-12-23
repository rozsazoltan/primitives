# Stack Overflow Question 76506400 — Answers

- Question ID: 76506400
- Question title: How to sort an array of objects based on object priority value
- Question URL: https://stackoverflow.com/questions/76506400/how-to-sort-an-array-of-objects-based-on-object-priority-value
- Question author: Boky
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76506558
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76506400/how-to-sort-an-array-of-objects-based-on-object-priority-value/76506558#76506558
- Question author: Boky

### Answer Markdown

Use **(working)**

```js
// (item.priority <= maxPriority) instead of (item.priority < maxPriority)
if (item.priority >= minPriority && item.priority <= maxPriority) {
  const priorityOffset = targetItemPriority < draggedItemPriority ? 1 : -1;
  return { ...item, priority: item.priority + priorityOffset };
}
```

instead of **(bad)**

```js
if (item.priority >= minPriority && item.priority < maxPriority) {
  const priorityOffset = targetItemPriority < draggedItemPriority ? 1 : -1;
  return { ...item, priority: item.priority + priorityOffset };
}
```

therefore, don't need to

```js
else if (item.priority === targetItemPriority) {
  return { ...item, priority: draggedItemPriority };
}
```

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
      const draggedItemPriority = draggedItem?.priority;
      const targetItemPriority = targetItem?.priority;

      if (draggedItemPriority === undefined || targetItemPriority === undefined || draggedItemPriority === null || targetItemPriority === null) {
        return data;
      }

      const minPriority = Math.min(draggedItemPriority, targetItemPriority);
      const maxPriority = Math.max(draggedItemPriority, targetItemPriority);

      const newData = map(data, (item) => {
        if (item.priority === draggedItemPriority) {
          return { ...item, priority: targetItemPriority };
        } else if (item.priority >= minPriority && item.priority <= maxPriority) {
          const priorityOffset = targetItemPriority < draggedItemPriority ? 1 : -1;
          return { ...item, priority: item.priority + priorityOffset };
        } 
        return item;
      });

      return orderBy(newData, 'priority');
    };

    /**
     ** Data
     */
    const mockedData = [
      { name: 'Item 0', priority: 0 },
      { name: 'Item 1', priority: 1 },
      { name: 'Item 2', priority: 2 },
      { name: 'Item 3', priority: 3 },
      { name: 'Item 4', priority: 4 },
      { name: 'Item 5', priority: 5 }
    ];
    const mockedDraggedItem1 = mockedData[1];
    const mockedTargetItem1 = mockedData[3];

    /**
     ** Test
     */
    console.log(updatePriorities(mockedData, mockedDraggedItem1, mockedTargetItem1))

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.21/lodash.min.js" integrity="sha512-WFN04846sdKMIP5LKNphMaWzU7YpMyCU245etK3g/2ARYbPK9Ub18eG+ljU96qKRCWh+quCY7yefSmlkQw1ANQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

<!-- end snippet -->
