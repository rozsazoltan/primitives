# Stack Overflow Question 79637949 — Answers

- Question ID: 79637949
- Question title: How do I trigger a Shadcn Tooltip on mobile?
- Question URL: https://stackoverflow.com/questions/79637949/how-do-i-trigger-a-shadcn-tooltip-on-mobile
- Question author: Jasperan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79637959
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79637949/how-do-i-trigger-a-shadcn-tooltip-on-mobile/79637959#79637959
- Question author: Jasperan

### Answer Markdown

The issue was discussed in an early issue ([#86](https://github.com/shadcn-ui/ui/issues/86#issuecomment-2241817826)) of Shadcn as well. In the end, the following suggestion received a high number of upvotes, but it was never actually integrated into Shadcn.

> Here is a tooltip that works on both mobile and desktop. We just handle all interactions ourselves.
> 
> We get the added benefit of having this work with tabbing i.e. on a form and using the Enter key to toggle open and close.
> 
> ```js
> const Tip = ({
>   content,
>   children,
>   className
> }: React.PropsWithChildren<{ content: string | React.ReactNode; className?: string }>) => {
>   const [open, setOpen] = React.useState(false);
> 
>   return (
>     <TooltipProvider delayDuration={0}>
>       <Tooltip open={open}>
>         <TooltipTrigger asChild>
>           <button
>             type="button"
>             className={cn('cursor-pointer', className)}
>             onClick={() => setOpen(!open)}
>             onMouseEnter={() => setOpen(true)}
>             onMouseLeave={() => setOpen(false)}
>             onTouchStart={() => setOpen(!open)}
>             onKeyDown={(e) => {
>               e.preventDefault();
>               e.key === 'Enter' && setOpen(!open);
>             }}
>           >
>             {children}
>           </button>
>         </TooltipTrigger>
>         <TooltipContent className={!content ? 'hidden' : ''}>
>           <span className="inline-block">{content}</span>
>         </TooltipContent>
>       </Tooltip>
>     </TooltipProvider>
>   );
> };
> ```
> <hr>
>
> Source: [`shadcn-ui/ui` #86 - Tooltip trigger onMobile (by devotox)](https://github.com/shadcn-ui/ui/issues/86#issuecomment-2241817826)

Events can also be assigned fixed values — for example, if you don't want it to close when clicked or tapped again during opening, but instead remain open until a click occurs elsewhere. And you can add additional keys, e.g., Escape for closing and Enter for passive opening.

```js
const Tip = ({
  content,
  children,
  className
}: React.PropsWithChildren<{ content: string | React.ReactNode; className?: string }>) => {
  const [open, setOpen] = React.useState(false);

  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip open={open}>
        <TooltipTrigger asChild>
          <button
            type="button"
            className={cn('cursor-pointer', className)}
            onClick={() => setOpen(true)}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onTouchStart={() => setOpen(true)}
            onKeyDown={(e) => {
              e.preventDefault();
              e.key === 'Enter' && setOpen(true);
              e.key === 'Escape' && setOpen(false);
            }}
          >
            {children}
          </button>
        </TooltipTrigger>
        <TooltipContent className={!content ? 'hidden' : ''}>
          <span className="inline-block">{content}</span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
```
