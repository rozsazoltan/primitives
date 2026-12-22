# Stack Overflow Question 76585600

- Question ID: 76585600
- Title: Apache Echarts using different dataset formats to achieve the same chart
- URL: https://stackoverflow.com/questions/76585600/apache-echarts-using-different-dataset-formats-to-achieve-the-same-chart
- Question author: Bueller
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

from:
https://apache.github.io/echarts-handbook/en/concepts/dataset/

It generates two charts from the same dataset:
```js
    source: [
        ['product', '2012', '2013', '2014', '2015'],
        ['Matcha Latte', 41.1, 30.4, 65.1, 53.3],
        ['Milk Tea', 86.5, 92.1, 85.7, 83.1],
        ['Cheese Cocoa', 24.1, 67.2, 79.5, 86.4]
    ]

```

and generates:
[![enter image description here](https://i.sstatic.net/ApRsN.jpg)](https://i.sstatic.net/ApRsN.jpg)

from:
[echarts dataset](https://apache.github.io/echarts-handbook/en/concepts/dataset/)

I can use a dataset source in a different format:
```js
    source: [
        { product: 'Matcha Latte', count: 823, score: 95.8 },
        { product: 'Milk Tea', count: 235, score: 81.4 },
        { product: 'Cheese Cocoa', count: 1042, score: 91.2 },
        { product: 'Walnut Brownie', count: 988, score: 76.9 }
    ]
```

So, using the different examples, I feel I should be able to generate the same two charts in the image using the dataset like:

```
    source: [
        {'product': 'Matcha Latte', 'year': '2012', 'value': 41.1},
        {'product': 'Matcha Latte', 'year': '2013', 'value': 30.4},
        {'product': 'Matcha Latte', 'year': '2014', 'value': 65.1},
        {'product': 'Matcha Latte', 'year': '2015', 'value': 53.3},
        {'product': 'Milk Tea', 'year': '2012', 'value': 86.5},
        {'product': 'Milk Tea', 'year': '2013', 'value': 92.1},
        {'product': 'Milk Tea', 'year': '2014', 'value': 85.7},
        {'product': 'Milk Tea', 'year': '2015', 'value': 83.1},
        {'product': 'Cheese Cocoa', 'year': '2012', 'value': 24.1},
        {'product': 'Cheese Cocoa', 'year': '2013', 'value': 67.2},
        {'product': 'Cheese Cocoa', 'year': '2014', 'value': 79.5},
        {'product': 'Cheese Cocoa', 'year': '2015', 'value': 86.4}
    ]
```


But cannot figure out how.

Yes, I 'can' remap the dataset into the array format used in the original example but think it should be much easier using native echart options

Any ideas?
