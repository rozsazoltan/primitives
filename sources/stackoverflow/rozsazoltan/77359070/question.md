# Stack Overflow Question 77359070

- Question ID: 77359070
- Title: Laravel migration to change an unsignedMediumInteger column
- URL: https://stackoverflow.com/questions/77359070/laravel-migration-to-change-an-unsignedmediuminteger-column
- Question author: user3467896
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a need to create a migration that changes an existing `unsignedMediumInteger` column to `nullable()`.

I have the following in my migration:

```php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use AppNew\Models\SubscriptionType;

return new class extends Migration
{
    public function up()
    {
        Schema::table('subscription_types', function ($table) {
            $table->unsignedMediumInteger('max_number_of_employees')->nullable()->change();
        });
    }
};
```

This throws an error as below:

> INFO  Running migrations.  
>
> 2023_10_25_103141_make_subscription_types_max_number_of_employees_field_nullable  108ms FAIL
> 
> Doctrine\DBAL\Exception 
> 
> Unknown column type "mediuminteger" requested. Any Doctrine type that you use has to be registered with \Doctrine\DBAL\Types\Type::addType(). You can get a list of all the known types with \Doctrine\DBAL\Types\Type::getTypesMap(). If this error occurs during database introspection then you might have forgotten to register all database types for a Doctrine Type. Use AbstractPlatform#registerDoctrineTypeMapping() or have your custom types implement Type#getMappedDatabaseTypes(). If the type name is empty you might have a problem with the cache or forgot some mapping information.

Any pointers on how to get around this, please?
