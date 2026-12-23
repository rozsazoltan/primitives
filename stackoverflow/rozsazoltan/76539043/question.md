# Stack Overflow Question 76539043

- Question ID: 76539043
- Title: Vuejs: How to edit name and insert icon in b-form-file
- URL: https://stackoverflow.com/questions/76539043/vuejs-how-to-edit-name-and-insert-icon-in-b-form-file
- Question author: Miedkes
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm doing vuejs frontend. And now I'm getting to the file uploading part. I use `<b-form-file>` :

```html
<b-form-group>
  <b-form-file
    placeholder="Choose a file or drop it here..."
    drop-placeholder="Drop file here..."
  />
</b-form-group>
```

[![enter image description here][1]][1]


  [1]: https://i.sstatic.net/ML2zc.png



Now I want to change the name `Browse` to `Upload` and want to insert an icon in it.
The work I did was to put `name` and `label` and `icon` inside `b-form-file` but it still won't change the name and insert the icon :

```html
<b-form-group>
  <b-form-file
    placeholder="Choose a file or drop it here..."
    drop-placeholder="Drop file here..."
    name="Upload" // or label
    label="Upload"
    icon="download"
  />
</b-form-group>
```

Is there a way to modify `name` and insert `icon` inside `b-form-file` ? I can tweak the CSS to change it but it's not really good to do so. Please help me how to handle this case. Thanks.
