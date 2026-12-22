# Stack Overflow Question 78947862

- Question ID: 78947862
- Title: How to get in a candlestick ECHARTS graph candles solid/hollow and how to get the volumns all of a color
- URL: https://stackoverflow.com/questions/78947862/how-to-get-in-a-candlestick-echarts-graph-candles-solid-hollow-and-how-to-get-th
- Question author: user27160653
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to making a widget for time and have a view of my favorite stock on the stock market. So after some searching I'm using ECharts that seem the best since now.

**However the charts in the examples on ECharts's site should be completed because according to the definition they should have full and empty candles as well as colored ones.**

Take some seconds to read carefully this:

> - **Solid** candles show that the *current close* price is *less* than the *current open* price.
> - **Hollow** candles show that the *current close* price is *greater* than the *current open* price.
> - **Red** candles show that the *current close* price is *less* than the *previous close* price.
> - **Green** candles show that the *current close* price is *greater* than the *previous close* price.
>
> Source: [Wikipedia - Candlestick chart](https://en.wikipedia.org/wiki/Candlestick_chart) (see the link if you want to know more)

### Solid and hollow candles

So how to make a chart like [this](https://echarts.apache.org/examples/en/editor.html?c=candlestick-brush&code=MYewdgzgLgBArgBwMIgDYgE4wLwwOQDEADEQCYCGAzMHgNwBQokspIA7mCulroQKbASJOvVH0YEgPSSAFlCgIIALmkCZ5DFAgA6cgnLAZfbZgDmkvgA9yAWwSo-ESRSjlJ5CBD5Rn5V5OgQYABrAFoAEQApAEltACsIcFEASAxyNnC_chwYAG1cgCIAJhIAFlCiAEYKooKAGkqiUoBWIu0AdlKGpqIATm0ADmbuygA2du1Syu7m5tLtXtGG0YGB3qEiAF06wpKmiuqiZvrGqcrB4ca5-aJ27rOLmfbmhaK6oqLKovWhbd2yg4VUYnI6lSiPK6UAbaUZLU5zbSUO5XAY3ZG9SqlUYbP7FAFVCrtEHNSgvLEzb7aIiUe6UN4oiazd5FOY_Ei4vblAlEAbEyhEKnIo69NqlLqnAYC5q9bqjZrnXoyopI9rtHE7PH7bm9YlrbQs-7NaFre4lbStWXUyYDZl05rq_5a6pfEFY85MiUvSo2xpQ_pDGZgqk0yq9dqLB2arnOyiuobab2miaJ31TBMyyH9A2h9qURq_DWcwGY11FaHjGZQxFC0pFUaDDNHXMQgajMuRosEyrHSvzC1XEkQpoI_tEUaUfrU97Yvod_HO4EzZr1pGWqXTK5WoWw-urd5zSpqguO6OhEog7HncVHMswuFNUoTEWy9r1xbMsEbLaF-dnyrEj4Om3ZUYXpYdwUqDcxzlDp3kxEU5ydM9allIp5g-VCIJ9UEXinRp2kPSY4LDPZ2R_JDlQvFl9UuI4Vn1RtSnWBNr1GDEgPeShaxnMiT0BOtiRWbo1TaeUZkaSZr3aaiU1bQ9ENPIoiWEqoE0tfpnyucNERDW5SmNaYSjlHjvz4gkywvCTbnuejV1OL5JJU8EDTQ18TI5X9vldcZJig-UBW-EY2NeWVIPNJYlInI9eKjQF-WJCSMIlaFrN9eNlyXc4pxKNY2VM2KiCKGo4wmdpsKY_oU2pXoXg9MdMUcj59K_DytSK6lXUVa0ZiOBNyoa7snivH0BihfMYs7drSmJK1IPuNUOmvCd5gGPyfIDD5VXc8iuXantTmCyhdKY2raInDSwOXFdkQGMrxu_TYGFECRxBgGwAE8kHUTRtC8KAAHkECgABLcAAApXokMGQCB0GwByABvSGJBgFwPG8JQYCR5JkhRmBEjgDBgD4TG0gyLI6noHG8ekAmiZJ1GshsPQEGBsBTDBtGAEpKdxlGAF9KbxiRyDAYHmZB8BMYAM3IVAvCF4WHFMPgwFITGkeFlGACMQHkEAbExxpFa1hxpagTG8GJsAoD4DA8BN4W0cx3I8HCdhQkicBHBgNnSCsPBNmRiRBeDmAoBANAQYQDWw4kKAMGB0wVYwS3yEsYGIAduOYHTzOAAUQDZ23U6xnP4_ehAGatjAQE8PAc9DrWJF1jB_YwAB1YHSCgGQjcdvHW_brhMEtghgAn7Pm5gfRSFINnTCNogB5R23LCgABlKB3ocWPp4kUBuDHoQG-npvm4QOvgclsAZbgMBgBvmAwcviA6hnjRbDfmA-FQd_f4AEoCCgO_CAwMABefAuZl33jAJg0AYAgG1nERG5dV4wyXmg_mDBYFILiPkPAZsoAO3wInUwchA65AANQvzrrkLYMAAA8-MIHGAAG7Az4GwDerD6GbBgJIGARQuabH4bgfkOD94YG8ITeGeDJFa35jnaQP915pCQJ4AAKlYC2-A2Dd17kbNUCBLCn2FufPGecICF2LnbPezdUBs2CC7NBmtYEwEsAAQQzhAaIasrBp1QKgMxZ8c7bBzqgcg2tf72OntrAwwRTC13vqQEepdCCqnaCE8xYcLHoLQLrSwsThbSz4H4QmDM3HTzRgALUjobGB7j3reMzn4_2RSYCy3lnwLBK9B4YDgBAPujTYHbyri7QhbM-AAA0SFWwcBoQOWDG65JXhwiAcA5YAFk9DFLxkM9gMs5YKxzl4ROjg2kBJgMMHO88bCqzAVLIRfSZ6cOJsoPIri0ESDYXLOADNpjfLgWgUeqN2CcBBRgXpXz3EwF-agf5mNQiAthYfUFiA0nLOnkHRRK8kndxcdPKpDi-Dm0to0AApFPKRSc5CWwGFSl5EgjC0t0Xge0VLG4vOJabUlbLKXUunmQul-AGWCubhHGO-BxyMrQSy8h_LRictCVrcJWsvE-MJc3HlwsxnV2AH4PgphMDvXFVraQztGauG0Aa22xqMDvUyK4JlMBdYpI0O9AA4rszpxy-AuqsQAGSmRrRBYAal2xAEc7pMA8lawgPYa-wawCVPxjIQ5vqY1xuFjYNmls0ZbLZmanN6d81ZB2aYgNPibE2zsSM_e4Cl5ECxc3bNEgdV4z1ZbW1RqTXFrxvi0glyOkov3harImM0Y2sNfax1FM0FurVh671UquknNgUGkNWMw0RtrtGrwsaq2Z00cDEIoaDlsH3XwQ9aCE2OKgMm1NF6r03o3T4wNUSYnbufZmg9baUa5tvvgAtRaXXMw6XgAt6dsl4yUaqlezTNWfKJbeg1u9w4DP9bexNUBPHSPIHs5uP6E7_JbbinOHaUYQDQwzEjWHYGDuHf3bD96ABycAbDRNLm8NBQbP2oHPemy9v7r3_pFu-rdCM00ZrXaJo9EAT1nu_UJl9Yn8Y4cfYJmTfrY0rPg2HWp9StVa0oxXcZ-A2ZgP9v2lGGrWn-I6fQ9-lQ1X72gBoXRy80Gq3VjAfMXKKO3pUxh_5Lq7O-Icy7ZefnXPTy7fgCAjj242fjhg0VzRZWwPc5oTGXnYE-abXp4WsWqN204R83IgXYFgFsNXd2bBPbewgL7BzKXw6V31aLUgDhoCnuCG18drhJ1ZG0PC_5b80HXz4DYLeO9KlArRaXDFkKXUH0hUQSd4K0mrddZgYekLMYpNJVM0gO2h52zSRt-A_jpYnbI-Y7laCav3MtgANTQBxvgbX4t4HifbMLLSIvtOY7AxD9ngd-ZdYNgjVryCjY-_ciARW8Y4oFjzZGdHXpcyevQGGT8ABk-O3qfW-lAX63hAY32hrDcA2OgA) with candles solid and hollow.

How I would like it to be (**but with colors**):<br>
[![Solid and hollow black and white][1]][1]<br>
(Source: [Wikipedia - Candlestick chart](https://en.wikipedia.org/wiki/Candlestick_chart))

**Colored like this** https://ibb.co/1fhsPrf
<br>(Source: tradingview.com - Title: Tesla)

### Uniform volumn color

Also I want to know how to have the volumns all of a color (example: azure) (together on the same grid, candles and volumns, not 2 grids).

How I would like volumns:<br>
[![Volumns all of one color][2]][2]

--------

P.S.
I would also like to point out (if any of the creators of ECharts  reads) that the volumns are sometimes a color that does not correspond to the rise or fall (e.g. it may happen that it is red if the stock goes up).

<h2>EDIT</h2>

After days of discussion in the comments of the answers the user **@rozsazoltan** has provided a satisfactory answer.

But I do not intend to split the points. I would like to insert them as `dataset: { source: rawData, },` because it will be easier to update the graph dynamically.

Now, assuming that the code for the data is
```js
rawData = [
  ["2004-01-02",10452.74,10409.85,10367.41,10554.96,168890000,-1,1],
  ["2004-01-05",10411.85,10544.07,10411.85,10575.92,221290000,1,-1],
  ["2004-01-06",10543.85,10538.66,10454.37,10584.07,191460000,1,1],
  ["2004-01-07",10535.46,10529.03,10432,10587.55,225490000,-1,-1],
  ["2004-01-08",10530.07,10592.44,10480.59,10651.99,237770000,-1,1],
  ["2004-01-09",10589.25,10458.89,10420.52,10603.48,223250000,1,-1],
  ["2004-01-12",10461.55,10485.18,10389.85,10543.03,197960000,1,1],
  ["2004-01-13",10485.18,10427.18,10341.19,10539.25,197310000,-1,1],
  ["2004-01-14",10428.67,10538.37,10426.89,10573.85,186280000,1,-1],
  ["2004-01-15",10534.52,10553.85,10454.52,10639.03,260090000,-1,1],
];
```

where each array is `[date, open, close, low, high, volumn, red/green, solid/hollow]`

[the last two values are random generated f*ke data just for trying]

**Is there a way to get a function (or by using a plugin) for assigning visually in the graph red/green color, solid/hollow candlestick without splitting the data in `series.data`?**

If there's not the better answer it's of @rozsazoltan, but I think it's legitimate to ask for a solution that fits more precisely.

  [1]: https://i.sstatic.net/e8fL3EYv.png
  [2]: https://i.sstatic.net/T1HmcgJj.png
