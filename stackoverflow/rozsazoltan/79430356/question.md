# Stack Overflow Question 79430356

- Question ID: 79430356
- Title: How to reset specific container child tags from TailwindCSS styles
- URL: https://stackoverflow.com/questions/79430356/how-to-reset-specific-container-child-tags-from-tailwindcss-styles
- Question author: Md Mahmud Hasan
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using TailwindCSS in Django project. TailwindCSS by default reset all tags default styles.

I am creating a blog page. The blog content is created with CKEditor 5. I am using `{{content|safe}}` to load the content as HTML.

The issue arise here. The content default tag styles are not showing so the content is not showing as expected. 

I have tried with row CSS to unset the TailwindCSS resets.
```css
.reset-default * {
  all: unset; 
  box-sizing: border-box; 
}

.reset-default p, 
.reset-default a, 
.reset-default button {
  all: unset;
}

.reset-default a {
  text-decoration: initial; 
  color: initial; 
}

.reset-default button {
  background: initial; 
  border: initial; 
}

.btn-custom {
  padding: 10px 20px;
  background-color: #3490dc;
  color: white;
  border-radius: 5px;
}
```

However it didn't work, so I tried with a TailwindCSS plugin: `@tailwindcss/typography`. I added `prose` class in the parent and the styles are added. But for the newlines it also taking margins for blank lines. Is there any way to reset the tags to default.
