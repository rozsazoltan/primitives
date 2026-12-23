# Stack Overflow Question 79578358

- Question ID: 79578358
- Title: How to make an upside down trapezoid border with a gap in the middle for a navbar?
- URL: https://stackoverflow.com/questions/79578358/how-to-make-an-upside-down-trapezoid-border-with-a-gap-in-the-middle-for-a-navba
- Question author: we aint
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Here's what I'd like to make:
![what I want to see](https://i.sstatic.net/MBWYmhep.png)

I'm trying to make a navbar with two separate sections of links with a border in the shape of an upside down trapezoid that has a gap in the middle (so I can add a logo in it). The left section has top, bottom, and left borders (but the right is open). The right section has top, bottom, and right borders (but the left is open).

I'm using React and Tailwind CSS. I tried `clip-path` but it cuts the borders completely. I also tried `::before` and `::after`  and it didn't work either. I need a simple solution for this.

Here's the code I currently have:

```jsx
<div className="w-full flex justify-center font-neo hidden sm:flex">
  <div className="w-[70%] flex items-center justify-between relative top-9">
    <ul className="flex items-center gap-8 list-none p-3 pl-4 ">
      <li>
        <Link to="/Acceuil" className="text-[#32060699] hover:text-red-600 hover:underline text-[10px]">ACCEUIL</Link>
      </li>
      <li>
        <Link to="/Apropos" className="text-[#32060699] hover:text-red-600 hover:underline text-[10px]">A-PROPOS</Link>
      </li>
      <li>
        <Link to="/Services" className="text-[#32060699] hover:text-red-600 hover:underline text-[10px]">SERVICES</Link>
      </li>
    </ul>
    <div className="relative -top-3">
      <img src="/pics/logo2.png" className="w-[110px] h-[85px]" />
    </div>

    <ul className="flex items-center gap-8 list-none p-3 pl-4  ">
      <li>
        <Link to="/Nosprojets" className="text-[#32060699] hover:text-red-600 hover:underline text-[10px]">NOS PROJETS</Link>
      </li>
      <li>
        <Link to="/Gallery" className="text-[#32060699] hover:text-red-600 hover:underline text-[10px]">GALLERY</Link>
      </li>
      <li>
        <Link to="/Contact" className="text-[#32060699] hover:text-red-600 hover:underline text-[10px]">CONTACT</Link>
      </li>
    </ul>
  </div>
</div>
```
