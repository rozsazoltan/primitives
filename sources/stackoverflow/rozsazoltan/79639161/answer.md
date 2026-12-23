# Stack Overflow Question 79639161 — Answers

- Question ID: 79639161
- Question title: Change value within COALESCE within SELECT in MYSQL query based on another field
- Question URL: https://stackoverflow.com/questions/79639161/change-value-within-coalesce-within-select-in-mysql-query-based-on-another-field
- Question author: user6631314
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79639189
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79639161/change-value-within-coalesce-within-select-in-mysql-query-based-on-another-field/79639189#79639189
- Question author: user6631314

### Answer Markdown

As mentioned, either IF or CASE can be used.

```sql
SELECT 
  p.post,
  CASE 
    WHEN u.deactivated = 1 THEN 'Deactivated'
    ELSE COALESCE(u.first, u.last, u.uname)
  END AS person
```
