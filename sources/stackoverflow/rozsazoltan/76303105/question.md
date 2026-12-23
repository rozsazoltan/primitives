# Stack Overflow Question 76303105

- Question ID: 76303105
- Title: How can I use TailwindCSS without internet?
- URL: https://stackoverflow.com/questions/76303105/how-can-i-use-tailwindcss-without-internet
- Question author: GlitchyTurtle32
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How can I compile and use TailwindCSS while offline? As in, have the full TailwindCSS and purge it to only what I require for my website, like normal, but with no internet access.

Unfortunately, the `npm install` command requires internet access at least during the installation. Is there a way to download/install it on another machine with internet access and then move the installed instance to the offline machine?

```none
# This requires internet access
npm install tailwindcss

# After this, I would be able to use the already downloaded Tailwind CSS
npx tailwindcss init
npx tailwindcss build styles.css -o output.css
```
