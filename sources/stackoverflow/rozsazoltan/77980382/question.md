# Stack Overflow Question 77980382

- Question ID: 77980382
- Title: spatie/laravel-data transfer object with array of string
- URL: https://stackoverflow.com/questions/77980382/spatie-laravel-data-transfer-object-with-array-of-string
- Question author: user275157
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Using [spatie/laravel-data](https://spatie.be/docs/laravel-data/v4/introduction) to create data transfer objects. I need to declare a property that takes an array of strings. 

The post payload will be as follows: 

    {
        "countries": ["en", "de"]
    }

How do I declare this in the spatie/laravel-data object? Tried doing this:

```php
class ExampleData extends Data
{
    public function __construct(

        public ?string $someProperty,
 
        #[DataCollectionOf(string::class)]
        public ?DataCollection $countries) 
        {
        
        }
    }
}
```

However, this throws an error:

> Data collection property countries has an annotation that isn't a data object or is missing an annotation.

How can I declare an array of integers or strings in this data object?
