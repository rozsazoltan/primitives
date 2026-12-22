# Stack Overflow Question 35769003 — Answers

- Question ID: 35769003
- Question title: Git commit count per day
- Question URL: https://stackoverflow.com/questions/35769003/git-commit-count-per-day
- Question author: Sanjay Dutt
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77851031
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/35769003/git-commit-count-per-day/77851031#77851031
- Question author: Sanjay Dutt

### Answer Markdown

> As seen in the [answer by @underscore_d](https://stackoverflow.com/a/48329147/15167500), with the following command, you can request the number of commits submitted on a daily basis.
>
> ```
> git log --date=short --pretty=format:%ad | sort | uniq -c
> ```

Utilizing this, I have prepared the commands necessary for monthly and yearly queries.

### Months

Using the awk command, **keep only the 6th and 7th characters from the date**, representing the numbers indicating the **month**.

```
git log --date=short --pretty=format:%ad | awk '{print substr($1, 6, 2)}' | sort | uniq -c
```

**Example Result**
```
12 01
60 02
12 03
13 04
10 05
 4 06
24 07
30 08
10 09
 2 10
89 11
46 12
```


### Yearly Months

Using the awk command, **keep only the first 7 characters from the date**, representing the numbers indicating the **year and month**.

```
git log --date=short --pretty=format:%ad | awk '{print substr($1, 1, 7)}' | sort | uniq -c
```

**Example Result**
```
 1 2017-01
 6 2017-02
12 2017-03
13 2017-04
10 2017-05
 7 2018-01
 5 2018-02
13 2019-08
 4 2020-02
14 2020-07
 2 2020-11
 1 2021-01
```


### Years

Using the awk command, **keep only the first 4 characters from the date**, representing the numbers indicating the **year**.

```
git log --date=short --pretty=format:%ad | awk '{print substr($1, 1, 4)}' | sort | uniq -c
```

**Example Result**
```
19 2017
42 2018
89 2019
 3 2020
```
