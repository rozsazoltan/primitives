# Stack Overflow Question 76782541 — Answers

- Question ID: 76782541
- Question title: How can I add custom column to grid?
- Question URL: https://stackoverflow.com/questions/76782541/how-can-i-add-custom-column-to-grid
- Question author: Saint
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79223106
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76782541/how-can-i-add-custom-column-to-grid/79223106#79223106
- Question author: Saint

### Answer Markdown

### Why is the `addSelect` in the question incorrect?

```php
$queryBuilder->addSelect('1 AS userCount');
```

In this case, the new value is no longer a new key within the entity but an additional value added alongside it. As a result, instead of an array of entities, the outcome is plain arrays, like this:
```
[
    [CompanyEntity, 'userCount' => 3],
    [CompanyEntity, 'userCount' => 5],
]
```

### How can I ensure that my new calculated value is placed within the Entity?

You need to use a subquery. In this case, the value will automatically merge into the entity.
```php
$queryBuilder->addSelect('(SELECT ...) AS userCount');
```

Thus, the result is:
```
[
    App\Entity\Company {id: 1, name: "Company A", userCount: 3},
    App\Entity\Company {id: 2, name: "Company B", userCount: 5},
]
```

### Example

##### Query

```php
public function createIndexQueryBuilder(
    SearchDto $searchDto,
    EntityDto $entityDto,
    FieldCollection $fields,
    FilterCollection $filters,
): QueryBuilder {
    // Call original createIndexQueryBuilder
    $queryBuilder = parent::createIndexQueryBuilder($searchDto, $entityDto, $fields, $filters);

    // Add custom value by addSelect (where "entity" will a "CompanyEntity")
    $queryBuilder->addSelect(
        '(SELECT COUNT(user.id) FROM App\Entity\User user WHERE user.company = entity.id) AS userCount'
    );

    return $queryBuilder;
}
```

##### View

```php
yield TextField::new('userCount')->onlyOnIndex();
```
