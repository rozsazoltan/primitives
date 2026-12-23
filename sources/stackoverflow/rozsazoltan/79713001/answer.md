# Stack Overflow Question 79713001 — Answers

- Question ID: 79713001
- Question title: Sheet component not displaying when using flex flex-col h-screen in layout
- Question URL: https://stackoverflow.com/questions/79713001/sheet-component-not-displaying-when-using-flex-flex-col-h-screen-in-layout
- Question author: 火焰与柠檬
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79713014
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79713001/sheet-component-not-displaying-when-using-flex-flex-col-h-screen-in-layout/79713014#79713014
- Question author: 火焰与柠檬

### Answer Markdown

The flex layout has complicated rendering behavior. I couldn't reproduce the exact error, but I think you need to provide a parent component that is not flex.

```js
function App() {
  return (
    <div className="relative h-screen">
      <div className='flex flex-col h-full'>
        <div className='flex-1 overflow-auto'>
          {currentPage == 'home' &&
          <Home />}
          {currentPage == 'rank' &&
          <Rank />}
          {currentPage == 'message' &&
          <Message />}
          {currentPage == 'profile' &&
          <Profile />}
        </div>
      </div>
      <Sheet>
        <SheetTrigger asChild>
          <Button>
            open
          </Button>
        </SheetTrigger>
        <SheetContent className="z-[9999]">
          <SheetHeader>
            <SheetTitle>OK</SheetTitle>
            <SheetDescription>good</SheetDescription>
          </SheetHeader>
          <div className="border-t my-2" />
        </SheetContent>
      </Sheet>
    </div>
  )
}
```
