# Stack Overflow Question 76121912

- Question ID: 76121912
- Title: Trying to show "..." after 110 characters using css
- URL: https://stackoverflow.com/questions/76121912/trying-to-show-after-110-characters-using-css
- Question author: see
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Hi I am having hard to show html and css to show "..." after 110 characters. Thing is width is fixed and height (number of lines) can be multiple as shown picture.[![enter image description here][1]][1]


  [1]: https://i.sstatic.net/kUld9.png

Here is the existing html and css code:
```
<div class="course-preview-body">
  <p class="course-preview-header">{{competency.title}}</p>
  <p class="product-preview-description">{{{competency.overview.statement.text}}}</p>
</div>
```
```
.course-preview-body {
    padding: 20px 15px 15px;
    border-bottom-left-radius: 4px;
    font-size: 14px;
    height: 100px;
    .course-preview-header {
      color: #000;
      font-weight: 700;
      margin-bottom: 5px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .product-preview-description {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
```

Help me to fix the give code to resolve the issue..
