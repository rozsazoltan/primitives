# Stack Overflow Question 79502923

- Question ID: 79502923
- Title: How to disable changing the value of <InputNumber> component using up, down, etc. arrows?
- URL: https://stackoverflow.com/questions/79502923/how-to-disable-changing-the-value-of-inputnumber-component-using-up-down-etc
- Question author: DZN
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Is there a way to disable the InputNumber component value from changing when pressing Up Arrow, Down Arrow, Home, End keys?

I tried this but it doesn't help:

    const onKeyDown = e => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            return false;
        }
    };

[example in sandbox][1]


  [1]: https://stackblitz.com/edit/achsdydn?file=src%2FApp.vue
