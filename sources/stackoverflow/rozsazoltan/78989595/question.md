# Stack Overflow Question 78989595

- Question ID: 78989595
- Title: PrimeVue FileUpload - Handle server upload error
- URL: https://stackoverflow.com/questions/78989595/primevue-fileupload-handle-server-upload-error
- Question author: guyaloni
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

When uploading files, server might return an error.
I can access the error through the event `error`:
```
@error="onUploadError"
```
However, I do not manage to manipulate the file list in order to remove them from preview.
Is it a way to access the uploader-state?
