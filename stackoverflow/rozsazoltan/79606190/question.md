# Stack Overflow Question 79606190

- Question ID: 79606190
- Title: Overflow: auto; content not scrollable in mobile landscape view
- URL: https://stackoverflow.com/questions/79606190/overflow-auto-content-not-scrollable-in-mobile-landscape-view
- Question author: Jules Fremiot
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Hi I am working on a React.js project (totally new to the framework) set up with TailwindCSS. I'm building a collapsing menu bar for mobile version which works as intended in Chrome DevTools (I set up a `min-height` to the div based on a `mobileMenu` react state that gets triggered on clicking a menu icon).

Overflowing content is scrollable in DevTools, however when I push the code to Vercel and check it on mobile phone in Safari and switch the device to landscape mode, the menu is not scrollable and it's basically blocked (the collapsing behaviour still works). 

I am a bit confused and could use a few hints from a front-end dev.

Here's my code: 
```html
<div className={!mobileMenu
  ? "bg-white fixed top-0 w-screen min-h-[400px] overflow-auto transform transition-[min-height] duration-600 ease-in-out origin-top"
  : "bg-white fixed top-0 w-screen min-h-0 max-h-0 transform transition-[min-height] duration-300 ease-in-out origin-top overflow-auto"}
>
  <ul className="mt-20 text-center px-5">
    <li className="text-skyBlue font-semibold border-b-2 pt-4 pb-2"><a href="/">Acceuil</a></li>
    <li className="text-skyBlue font-semibold border-b-2 p-2"><a href="/">Covoiturages</a></li>
    <li className="text-skyBlue font-semibold border-b-2 p-2"><a href="/">Contact</a></li>
    <li className="text-skyBlue font-semibold border-b-2 p-2"><a href="/">
    <i className="text-lg mr-2 bi bi-search text-skyBlue"></i>
    <span className="text-skyBlue">Rechercher</span>
    </a></li>
    <li className="text-skyBlue font-semibold border-b-2 p-2"><a href="/">
    <i className="text-lg mr-2 bi bi-plus-circle-fill text-skyBlue"></i>
    <span className="text-skyBlue">Ajouter un trajet</span>
    </a></li>
    <li className="text-skyBlue font-semibold border-b-2 p-2"><a href="/">
    <i className="text-lg mr-2 bi bi-person-fill text-skyBlue"></i>
    <span className="text-skyBlue">Connexion</span>
    </a></li>
  </ul>
</div>
```
