# Stack Overflow Question 79404692 — Answers

- Question ID: 79404692
- Question title: How can I efficiently copy the entries from one Map to another Map where the target Map has multiple reference variables?
- Question URL: https://stackoverflow.com/questions/79404692/how-can-i-efficiently-copy-the-entries-from-one-map-to-another-map-where-the-tar
- Question author: user2309803
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79404709
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79404692/how-can-i-efficiently-copy-the-entries-from-one-map-to-another-map-where-the-tar/79404709#79404709
- Question author: user2309803

### Answer Markdown

I don't think there's anything particularly wrong with using for...of. If you really want to avoid it, you could try using forEach, but opinions on this are divided.

Here are a few related topics from earlier.

* [Loop (for each) over an array in JavaScript](https://stackoverflow.com/a/9329476/15167500) - StackOverflow
* [Loops- forEach, for, for....of, for...in](https://stackoverflow.com/a/50695510/15167500) - StackOverflow
* [Why should forEach be preferred over regular iterators?](https://stackoverflow.com/a/49424599/15167500) - StackOverflow
* [Should one use for-of or forEach when iterating through an array?](https://stackoverflow.com/a/50844413/15167500) - StackOverflow
* [What is the most efficient way to deep clone an object in JavaScript?](https://stackoverflow.com/a/122704/15167500) - StackOverflow

I don't know the goal of the task. If the goal is simply copying, using the constructor or forEach seems like a good solution. Among the mentioned posts, there are a few that go quite deep into the topic, and I can only recommend reading all of them.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    // Constants for map size and test iterations
    const MAP_SIZE = 100000;
    const TEST_RUNS = 100;

    // Create a map with MAP_SIZE entries
    const mapFrom = new Map();
    for (let i = 0; i < MAP_SIZE; i++) {
      mapFrom.set(i, `value_${i}`);
    }

    // Function to run tests TEST_RUNS times and calculate average, min, and max
    function test(testName, testFunction) {
      const times = [];

      // Run the test TEST_RUNS times
      for (let i = 0; i < TEST_RUNS; i++) {
        const start = performance.now();
        testFunction();
        const end = performance.now();
        times.push(end - start);
      }

      // Calculate average, min, and max
      const avg = times.reduce((a, b) => a + b, 0) / times.length;
      const min = Math.min(...times);
      const max = Math.max(...times);

      // Log the results
      console.log(`${testName}:`);
      console.log(`  Average Time: ${avg.toFixed(2)} ms`);
      console.log(`  Min Time: ${min.toFixed(2)} ms`);
      console.log(`  Max Time: ${max.toFixed(2)} ms`);
    }

    // 1. Using Map constructor to copy
    test('Map Constructor', () => {
      const mapToConstructor = new Map(mapFrom);
    });

    // 2. Using for...of loop to copy
    test('for...of loop', () => {
      const mapToForOf = new Map();
      for (const [key, value] of mapFrom) {
        mapToForOf.set(key, value);
      }
    });

    // 3. Using forEach to copy
    test('forEach', () => {
      const mapToForEach = new Map();
      mapFrom.forEach((value, key) => {
        mapToForEach.set(key, value);
      });
    });

<!-- end snippet -->
