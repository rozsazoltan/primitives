# Stack Overflow Question 76017181

- Question ID: 76017181
- Title: laravel adjacency list - get subquery exists depth
- URL: https://stackoverflow.com/questions/76017181/laravel-adjacency-list-get-subquery-exists-depth
- Question author: rst630
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

rootCategory is HasOne relation:

    public function rootCategory()
    {
        return $this->hasOne(PartnerCategory::class, 'partner_id', 'id')->where('partner_category_main', 1);
    }

then:

    $categories = Partner::restaurants()->with('rootCategory')->get()->pluck('rootCategory')


then I need to know if rootCategory has childs with depth >1 and doing in CategoryResource:

    $this->descendants()->whereDepth('>', 1)->exists()

but it making much more queries. How I can to query this same time with rootCategory relation?

I tried `with(['rootCategory' => function($q) {return $q->descendants();}])` but it not working
