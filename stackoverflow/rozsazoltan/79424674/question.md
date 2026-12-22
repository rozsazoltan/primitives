# Stack Overflow Question 79424674

- Question ID: 79424674
- Title: Unexpected token CloseSquareBracket error with TailwindCSS v4 and Parcel
- URL: https://stackoverflow.com/questions/79424674/unexpected-token-closesquarebracket-error-with-tailwindcss-v4-and-parcel
- Question author: Vatshal Negi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I followed all the steps mentioned in the Tailwind v4 docs, to setup TailwindCSS v4 with parcel . After setup when i am running local server then i got this error.

```none
Server running at http://localhost:1234
🚨 Build failed.

@parcel/transformer-css: Unexpected token CloseSquareBracket

C:\Users\vatsh\OneDrive\Desktop\study\coding\4\src\index.css:1781:11            
    > 1780 |   .\[host\:\]port\] {
    > 1781 |     host: ]port;
           |           ^
      1782 |   }
      1783 |   .\[keywords\:node-addon-api\] { 
```

I am clueless because it is showing error in tailwind inbuilt file code (`index.css`) which I can't edit.

`index.css` file contains only this:
```css
@import "tailwindcss";
```

It's happening only in TailwindCSS v4. Please help me to resolve this error.
