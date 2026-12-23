# Stack Overflow Question 79686303

- Question ID: 79686303
- Title: Navbar works on desktop and iOS but overflows on Android
- URL: https://stackoverflow.com/questions/79686303/navbar-works-on-desktop-and-ios-but-overflows-on-android
- Question author: Mohammed Saraf Khan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm building a portfolio site using React and Tailwind CSS.

The navbar works perfectly on desktop screens and iOS devices (like iPhones), but on Android phones (tested in Chrome and Samsung Internet), the navbar is overflowing off the screen or behaving unexpectedly.

```html
<nav className="fixed top-0 left-0 w-full bg-transparent overflow-x-hidden">
  <div className="max-w-[1200px] mx-auto px-4 flex justify-between items-center">
    <NavbarLogo />
    <NavbarLinks />
  </div>
</nav>
```
