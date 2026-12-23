# Stack Overflow Question 79543729 — Answers

- Question ID: 79543729
- Question title: Why is my position 1 not defined in the loop?
- Question URL: https://stackoverflow.com/questions/79543729/why-is-my-position-1-not-defined-in-the-loop
- Question author: Alexander
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79543738
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79543729/why-is-my-position-1-not-defined-in-the-loop/79543738#79543738
- Question author: Alexander

### Answer Markdown

Because in the if statement, you are referring to the `position_1` variable and not to `menu_position.position_1`.

```js
if (question == position_1) { // Error: position_1 is not defined
  alert(menu_position.position_1.position_Name)
}
```

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    let position_Name = prompt('Enter position name please', 'Coffee');
    let price = prompt('Enter price on this position', '3$');


    let menu_position = {
        position_1: {
            position_Name,
            price
        }

    };
    alert(menu_position.position_1.price);
    let position_Name2 = prompt('Enter position name please', 'Steak');
    let price2 = prompt('Enter price on this position please', '10$');

    menu_position.position_2 = {position_Name2, price2};

    let question = prompt('Select position please (position_1, position_2)', 'position_1');

    alert(menu_position.position_1.position_Name)
    if (question == menu_position.position_1){
        alert(menu_position.position_1.position_Name)
    }

<!-- end snippet -->

Or did you want to put it in a string as `"position_1"`? It's not very clear.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    let position_Name = prompt('Enter position name please', 'Coffee');
    let price = prompt('Enter price on this position', '3$');


    let menu_position = {
        position_1: {
            position_Name,
            price
        }

    };
    alert(menu_position.position_1.price);
    let position_Name2 = prompt('Enter position name please', 'Steak');
    let price2 = prompt('Enter price on this position please', '10$');

    menu_position.position_2 = {position_Name2, price2};

    let question = prompt('Select position please (position_1, position_2)', 'position_1');

    alert(menu_position.position_1.position_Name)
    if (question == "position_1"){
        alert(menu_position.position_1.position_Name)
    }

<!-- end snippet -->
