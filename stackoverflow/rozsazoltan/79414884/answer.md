# Stack Overflow Question 79414884 — Answers

- Question ID: 79414884
- Question title: Localized database in laravel
- Question URL: https://stackoverflow.com/questions/79414884/localized-database-in-laravel
- Question author: Jafes
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79414920
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79414884/localized-database-in-laravel/79414920#79414920
- Question author: Jafes

### Answer Markdown

Use a popular, well-maintained package. This will likely lead to fewer errors and more productive results, especially as a beginner.

* [`spatie/laravel-translatable`](https://github.com/spatie/laravel-translatable)

It creates the necessary storage method and provides you with configuration options through the Model to make certain columns "translatable" and save different translations.

#### Install

```
composer require spatie/laravel-translatable
```

#### Get Started

You need to add the `HasTranslations` trait to the model in which you want to make certain columns translatable. After that, you need to list the names of the translatable columns in the $translatable array.

IMPORTANT! The translatable columns must be in JSON or TEXT format in order for the package to store all translations in the column. The logic is that the title (and description) column(s) is JSON/TEXT, and you can store the text in three languages in one column, with functions provided through the Trait to ensure structured saving and querying.

> * First, you need to add the `Spatie\Translatable\HasTranslations` trait.
> * Next, you should create a public property `$translatable` which holds an array with all the names of attributes you wish to make translatable.
> * Finally, you should make sure that all translatable attributes are set to the `json` datatype in your database. _If your database doesn't support `json` columns, use `text`._

```php
use Illuminate\Database\Eloquent\Model;
use Spatie\Translatable\HasTranslations;

class Villa extends Model
{
    use HasTranslations;
    
    public $translatable = ['title', 'description']; // translatable attributes

    // ...
}
```

When using the Model, you can use the `setTranslation` function to store a translation for a specific column in a given language and the `getTranslation` function to retrieve a translation for a specific column in a given language. These two functions can only be called from a model if the `HasTranslations` trait has been associated with it beforehand.

```php
$villas = new Villas;
$villas
   ->setTranslation('title', 'en', 'Name in English')
   ->setTranslation('title', 'nl', 'Naam in het Nederlands')
   ->save();

$englishTitle = $villas->getTranslation('title', 'en');

$allTitleArray = $villas->getTranslations('title'); // ['en' => ..., 'nl' => ...]
```

You can also filter records based on whether a specific column has a translation in a given language using the `whereLocale` function.

```
$villasWhereHasEnglishTitle = Villas::whereLocale('name', 'en')
  ->get();
```

Or you can search for a specific value by providing a third parameter:

```
$villasWhereHasEnglishTitle = Villas::whereLocale('name', 'en', 'Name in English')
  ->get();
```

In addition, it also supports storing language-specific data in JSON format. I didn't elaborate on this in my response, but you can review all the features in the documentation.

* [Translatable Eloquent Models](https://spatie.be/docs/laravel-translatable/v6/introduction) - Laravel Translatable Docs
  * [Removing translations](https://spatie.be/docs/laravel-translatable/v6/basic-usage/removing-translations)
  * [Replacing translations](https://spatie.be/docs/laravel-translatable/v6/basic-usage/replacing-translations)
  * [Querying translations](https://spatie.be/docs/laravel-translatable/v6/basic-usage/querying-translations)
  * [Validation translations](https://spatie.be/docs/laravel-translatable/v6/basic-usage/validating-translations)
  * [Handle missing translations](https://spatie.be/docs/laravel-translatable/v6/basic-usage/handling-missing-translations)
* [A trait to make Eloquent models translatable](https://github.com/spatie/laravel-translatable/blob/main/README.md) - GitHub
