# Stack Overflow Question 79713001

- Question ID: 79713001
- Title: Sheet component not displaying when using flex flex-col h-screen in layout
- URL: https://stackoverflow.com/questions/79713001/sheet-component-not-displaying-when-using-flex-flex-col-h-screen-in-layout
- Question author: 火焰与柠檬
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm learning React + TailwindCSS + shadcn/ui.

I'm trying to open a Sheet component (a popover/modal), but it doesn't show up when I wrap my page content in a flex container like this:

```js
function App() {
  return (
    <>
      <div className='flex flex-col h-screen'>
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
    </>
  )
}
```

However, if I remove the `<div className="flex flex-col h-screen">`, the Sheet displays correctly.

Why does this happen, and how can I fix it without removing the flex layout?
