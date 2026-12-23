# Stack Overflow Question 75981870 — Answers

- Question ID: 75981870
- Question title: How to put the hash value at the end of the static resources built when vite is packaged
- Question URL: https://stackoverflow.com/questions/75981870/how-to-put-the-hash-value-at-the-end-of-the-static-resources-built-when-vite-is
- Question author: Xiaobing Zhu
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76032536
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75981870/how-to-put-the-hash-value-at-the-end-of-the-static-resources-built-when-vite-is/76032536#76032536
- Question author: Xiaobing Zhu

### Answer Markdown

## Don't use special charachters in filename

When translating in Vite, a file is generated. By default, the file name cannot contain special characters such as `?`. Therefore, if you remove and/or replace it (to `-` or another) with an accepted character, it should work.

-- However, I don't understand why it's good if the file extension drifts into the middle of the file, losing its meaning.

## Example

```js
assetFileNames: "static/[name]-[extname]-[hash]"
// Result: "myFileName-svg-21b4adfd"
```
