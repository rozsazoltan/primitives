# Stack Overflow Question 78893663

- Question ID: 78893663
- Title: Apache eCharts - stacking/unstacking rearranges bars
- URL: https://stackoverflow.com/questions/78893663/apache-echarts-stacking-unstacking-rearranges-bars
- Question author: Onychomys
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a set of data that are originally presented as bars grouped by month. I have a button that stacks/unstacks the bars by simply assigning them the same stacking word to stack them or assigning them an index to unstack. The data themselves are never changed, they remain in the same order in an array of categories, and each month's data points remain in the same places in an array corresponding to months within the categories.

Here's the code that actually does the stacking/unstacking. The call to setOptions at the bottom of the function triggers the echart automatic redraw.

[![enter image description here][1]][1]

 An example:

 [![enter image description here][2]][2]


so in this example, I have 15 categories and it's after stacking, so the stack variables are all "stackMe!". The data field has months 0, 1, and 2. 

So far, so good. When the data is first loaded as unstacked, bars are in the proper order. Here's what it looks like for the middle month, where the first category is 13 and the second is 1. 

[![enter image description here][3]][3]


Things remain in order after stacking (the little slice with 1 is too thin to see here, but it's there) (...also, yes, I know it's impossible to read those data labels, it's what my client wants and I hate it but they pay me):  

[![enter image description here][4]][4]


but then when I push the button to unstack them again, the 13 moves to the end of the group: 
[![enter image description here][5]][5]


Seems like it's probably an off-by-one error, but the data is the exact same as it was before the stacking: 
[![enter image description here][6]][6]


I've tried re-sorting the categories and re-sorting the data within each category, but no luck. Additionally, if I stack them a second time, the 13 is on the bottom where it belongs, it doesn't somehow end up on top next to the 12. So the data is presumably in the way it should be. 

Anybody have any idea what might be going on? I could delete and redraw the entire chart, I guess, but that would flicker on the screen and look weird. And I shouldn't have to go to that extreme, that's a silly way to fix the problem. There must be a better way.


  [1]: https://i.sstatic.net/1KboRTy3.jpg
  [2]: https://i.sstatic.net/8KWzQeTK.jpg
  [3]: https://i.sstatic.net/3GEDbQsl.jpg
  [4]: https://i.sstatic.net/XIbYLsec.jpg
  [5]: https://i.sstatic.net/Z4kB72wm.jpg
  [6]: https://i.sstatic.net/mFWhzpDs.jpg
