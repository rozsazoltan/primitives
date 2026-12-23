# Stack Overflow Question 79430795

- Question ID: 79430795
- Title: Tailwind breakpoints overwritten when used inside specific component
- URL: https://stackoverflow.com/questions/79430795/tailwind-breakpoints-overwritten-when-used-inside-specific-component
- Question author: leosole
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Context: I'm building some libraries to help me build a portal with microfrontends. I have a ui library (with ui components), a commons library (uses ui, has shared components for all microfrontends), a renderer library (uses ui, is used for rendering strapi data). All of them uses tailwind css. 

Problem: When I use a component from the commons library that accepts children, the breakpoints from the component used as child are not working. If I use the same component outside the commons component, the breakpoints work. For example:

```
<CommonsComponent>
  <ComponentWithBreakpoint /> // breakpoints do not work
</CommonsComponent>
```
```
<ComponentWithBreakpoint /> // breakpoints work
```

Looking at the dev tools, I can see the class with the breakpoint not being applied (lg:flex-row from layout.css):

[![enter image description here][1]][1]

The flex-col class is also coming from a different file (page.css)

The components are:
```
const CommonsComponent = ({children}: {children: React.ReactNode}) => {
return (<div className="flex flex-col gap-4 w-full lg:w-[70%]">
  {children}
</div>)
} //from the commons library
```
```
const ComponentWithBreakpoint = () => {
return (
<div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 w-full">
  //content
</div>
)} // from one of the microfrontends
```

  [1]: https://i.sstatic.net/zOrG4Po5.png
