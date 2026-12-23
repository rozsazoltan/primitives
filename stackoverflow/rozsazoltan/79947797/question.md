# Stack Overflow Question 79947797

- Question ID: 79947797
- Title: TailwindCSS CLI v4.3.0 is generating boilerplate classes
- URL: https://stackoverflow.com/questions/79947797/tailwindcss-cli-v4-3-0-is-generating-boilerplate-classes
- Question author: Thomas the Programmer
- Answer author: rozsazoltan
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

UPDATE: cause was identified as that the binary was in the same folder as the source files, so it was scanning itself and finding all the strings inside itself. 

When I run the CLI on Linux, I am getting a shitload of boilerplate classes. This happens whether I use --optimize or not.

According to the kind helpful replies, it should be the same result as [Tailwind Playground][1]


```bash
mkdir tailwind-project 
cd tailwind-project 
curl -sLO https://github.com/tailwindlabs/tailwindcss/releases/latest/download/tailwindcss-linux-x64
chmod +x tailwindcss-linux-x64 
echo '@import "tailwindcss";' > input.css
echo '<!DOCTYPE html><title>a</title><link rel="stylesheet" href="output.css"><body class="bg-blue-500 flex items-center justify-center h-screen"><h1 class="text-white text-4xl font-bold">It works!</h1>' > index.html 
./tailwindcss-linux-x64 -i input.css -o output.css --optimize
grep "color-stone" output.css
```

If grep finds color-stone, something went wrong. This does not match the result of playground tailwind, nor does it match npm tailwind-cli

I've posted the output on [Pastebin][2]



To understand what i mean by the boilerplate classes, I am referring to colors like color-stone-50, 100, 300, etc. which are not present in my HTML file, and do not generate in the playground. Or if we went by filesize, its the difference between 400 LOC (all tab) in playground and 4k LOC in my output file


  [1]: https://play.tailwindcss.com/
  [2]: https://pastebin.com/Qef2S42u


Ok. 

When installed with npm and then run with npm, our 
```
mkdir tailwind-npm
cd tailwind-npm
npm init -y
echo '@import "tailwindcss";' > input.css
npm install tailwindcss @tailwindcss/cli
echo 
```

and then we run `npx @tailwindcss/cli -i input.css -o output.css --watch`

resulting output.css file is 188 lines; or 292 lines if we remove watch and add `--optimize`

i lack the understanding as to why its happening this way. The inconsistency is actually bothering me though.
