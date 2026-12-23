# Stack Overflow Question 77808521

- Question ID: 77808521
- Title: Bootstrap 5: make input file the same height of other fields
- URL: https://stackoverflow.com/questions/77808521/bootstrap-5-make-input-file-the-same-height-of-other-fields
- Question author: Sandy
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using this simple template to show a registration form with file attachment field:

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    /* the problem is here when I try to modify the height for myself */
    .mycustom {
      line-height: 2.75;
      z-index: 999;
    }

<!-- language: lang-html -->

    <!-- bootstrap@5.3.2 -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN" crossorigin="anonymous">
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-C6RzsynM9kWDrMNeT87bh95OGNyZPhcTNXj1NW7RuBCsyN/o0jlpcV8Qyq46cDfL" crossorigin="anonymous"></script>
        
    <!-- code -->
    <div class="text-center">
      <div class="container col-xl-10 col-xxl-8 px-4 py-5">
        <main>
          <form class="p-4 p-md-5 border rounded-3 bg-light">
            <div class="form-floating mb-3">
              <input type="email" class="form-control" id="floatingInput" placeholder="name@example.com">
              <label for="floatingInput">Email address</label>
            </div>
            <div class="form-floating mb-3">
              <input type="password" class="form-control" id="floatingPassword" placeholder="Password">
              <label for="floatingPassword">Password</label>
            </div>
            <div class="mb-3">
              <input type="file" class="form-control mycustom" id="formFiles" name="files" aria-describedby="inputGroupFileAddon04" aria-label="Upload" required>
            </div>
            <div class="checkbox mb-3">
              <label>
                <input type="checkbox" value="remember-me"> Remember me
              </label>
            </div>			  
            <button class="w-100 btn btn-lg btn-primary" type="submit">Sign up</button>
            <hr class="my-4">
            <small class="text-muted">By clicking Sign up, you agree to the terms of use.</small>
          </form>
        </main>
      </div>
    </div>

<!-- end snippet -->

I add this piece of CSS to have the same height in input file but I would like to know if exists a responsive way to specify height:

```css
.mycustom{
  line-height: 2.75;
  z-index: 999;
}
```


**EDIT:** I wish to specify the same height for `file input` field preserving template responsiveness, not how to specify a css. 
