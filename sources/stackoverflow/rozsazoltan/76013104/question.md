# Stack Overflow Question 76013104

- Question ID: 76013104
- Title: separate query return string and digit in Laravel
- URL: https://stackoverflow.com/questions/76013104/separate-query-return-string-and-digit-in-laravel
- Question author: Mehdi Bakhtiari
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

beginner Question : 
I have query like this :



     $arr1 = BillProduct::where('bill_id', '=', $bill->id)->get('quantity'); 
     $arr2 = BillProduct::where('bill_id', '=', $bill->id)->get('product_id');


and its return like this :


    [[{"quantity":15}], [[{"product_id":2}]



how can i get just digit like 15, 2 ??
and how get in foreach next to each other? like
<br>15,2<br>
18,3<br>
...<br>
return in 2 variable like :

    return $arr1, $Arr2;
