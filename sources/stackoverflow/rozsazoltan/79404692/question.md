# Stack Overflow Question 79404692

- Question ID: 79404692
- Title: How can I efficiently copy the entries from one Map to another Map where the target Map has multiple reference variables?
- URL: https://stackoverflow.com/questions/79404692/how-can-i-efficiently-copy-the-entries-from-one-map-to-another-map-where-the-tar
- Question author: user2309803
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have found a way to copy the entries from one Map to another Map where the target Map has multiple reference variables but I suspect it is not optimal. Is there a shorter/more efficient way?

    const mapFrom = new Map([[1, 'from']]);
    const mapTo = new Map([[1, 'to']]);
    const refMapTo = mapTo;
    mapTo.clear();
    for (const [key, value] of mapFrom) mapTo.set(key, value);
    if (mapTo.get(1) === mapFrom.get(1) && mapTo === refMapTo) {
      console.log('this code works but can I avoid the `for...of` iteration?');
    }
