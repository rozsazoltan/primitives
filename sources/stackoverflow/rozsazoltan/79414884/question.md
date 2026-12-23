# Stack Overflow Question 79414884

- Question ID: 79414884
- Title: Localized database in laravel
- URL: https://stackoverflow.com/questions/79414884/localized-database-in-laravel
- Question author: Jafes
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm super new to both laravel and vue, but currently working on a project that uses Vue on frontend and laravel on the backend. It's a website that allows users to rent villas for a vocation. The main challenge is that it's supposed to work on 3 languages: *English, Polish and German*.

Since I'm unexperienced with the whole website building thing I didn't know where to begin and started with frontend. Most of the pages of my application are supposed to be static, so I did most of the localization using Vue i18n plugin and storing locale data in 3 json files.

However when it comes to villa rental form, it requires backend, and I need to implement the entire CRUD for individual villas, and all data must be stored in 3 languages.
So my question is - what's the most optimal way to store that data?

Like I can create a table for villas that will contain all localized data in one place like this:

    Schema::create('villas', function (Blueprint $table) {
        $table->id();
        $table->string('title_en')->nullable();;
        $table->text('description_en')->nullable();
        $table->string('title_de')->nullable();;
        $table->text('description_de')->nullable();
        $table->string('title_pl')->nullable();;
        $table->text('description_pl')->nullable();
        $table->timestamps();
    });

Or I can separate it into several tables like this:

    Schema::create('villas', function (Blueprint $table) {
        $table->id();
        $table->timestamps();
    });

    Schema::create('languages', function (Blueprint $table) {
        $table->id();
        $table->string('code');
        $table->timestamps();
    });

    Schema::create('villas_localized', function (Blueprint $table) {
        $table->id();
        $table->foreignId('villa_id')->constrained('villas')->onDelete('cascade');
        $table->foreignId('language_id')->constrained('languages')->onDelete('cascade');
        $table->string('title')->nullable();
        $table->string('description')->nullable();
        $table->timestamps();
    });

Option number three is to not create any additional tables for localization but use a package like laravel-translatable.

What approach is the most optimal provided that the number of items that require translation is relatively small (several dozens max)?
