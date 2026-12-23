# Stack Overflow Question 76437352

- Question ID: 76437352
- Title: orderBy not working with as keyword laravel query
- URL: https://stackoverflow.com/questions/76437352/orderby-not-working-with-as-keyword-laravel-query
- Question author: DG Hub
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using query and orderby isn't working

  

    $query = Post::query()->latest();
    if ($request->input('popular') == 'true') {
      $query->where('hide_search',0)->orderByDesc('viewer');
    }
and 

    if ($request->input('popular') == 'true') {
     $query->where('hide_search',0)->orderByDesc('posts.viewer');
    }

and

    if ($request->input('popular') == 'true') {
     $query->where('hide_search',0)->orderBy('posts.viewer','DESC');
    }
