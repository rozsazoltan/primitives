# Stack Overflow Question 76043826 — Answers

- Question ID: 76043826
- Question title: React table class not sorting strings as numbers first
- Question URL: https://stackoverflow.com/questions/76043826/react-table-class-not-sorting-strings-as-numbers-first
- Question author: Eduardo G
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76044188
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76043826/react-table-class-not-sorting-strings-as-numbers-first/76044188#76044188
- Question author: Eduardo G

### Answer Markdown

By default, the `useSortBy` hook sorts text values before numbers. To achieve the expected behavior of sorting numbers first, you'll need to override the default sorting rules.

You need to override the `sortType` basic value with your own rule.

### sortType parameters

> sortType: String | Function(rowA: <Row>, rowB: <Row>, columnId: String, desc: Bool)

The `sortType` requires three parameters: the two rows to be compared and the identifier of the column to be taken into consideration.

### Example 

**Declare custom sort function**
```js
const {
  // ...
} = useTable(
  {
    columns,
    data,
    initialState: {
      // ...
    },
    filterTypes,

    // Here --------
    sortTypes: {
      custom: (rowA, rowB, columnId) => {
        const a = rowA.values[columnId];
        const b = rowB.values[columnId];
        
        if (!isNaN(Number(a)) && !isNaN(Number(b))) {
          return Number(a) - Number(b);
        }
        return a.localeCompare(b);
      }
    },
    // -------------

  },
  useFilters,
  useGlobalFilter,
  useSortBy,
  usePagination
)
```

**Use your sort function on your column**
```js
columns: [
  {
    Header: "Column #1",
    accessor: "column_1",
    sortType: "custom" // here
  },
  {
    Header: "Column #2",
    accessor: "column_2",
    sortType: "custom" // here
  }
]
```
