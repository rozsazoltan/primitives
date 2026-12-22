# Stack Overflow Question 77952270

- Question ID: 77952270
- Title: How to show X-axis label for the only points where data is available?
- URL: https://stackoverflow.com/questions/77952270/how-to-show-x-axis-label-for-the-only-points-where-data-is-available
- Question author: YogeshK887
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am plotting a time graph with echarts. I have only two data points I want to show in the graph. The graph shows those two points correctly, but it shows more than 2 labels on x axis (time axis), which is obviously the uniform time difference between those 2 data points. What I want is to see the time labels only for the data points I have. How can I do that?

I tried passing the time values in `xAxis.data` also, but it is not working.

I have created a demo graph for reference [here](https://echarts.apache.org/examples/en/editor.html?c=line-simple&code=PYBwLglsB2AEC8sDeAoWsBOBTAziGOEAblgFyxgYCuWANGrAEYCGAxgNYDmGwV0AJgGFgAG2AZyAcgDuACwhgsk-ujDBRkEOVTpVGCJ05YJsScwAeEHMobocs4NPKUaK3YvNgAymACeIsmRbXQAzGG8IAC9AgEYAJmCAXwZEtzVRRmBzbWD9TlkwchiANjd0EKxmMCpsHN1dAFtmDHY6-t17R2dqLGD0VL7YJs4IVgAVXxBAnXa7BydYEOYRHF7ZgdnsHDVaoNm5rooeweT609gN2H4q5gAtdQa21UnAyQhoQn4lFLduCH4nrBWOFmO8ADLMRhYETdGg_BhEKxUZYAWWYWlgAG0ALpuAJGASAvxTKQ4Vg8EQiGz1ZYGaBSAIhMDU3QKLANAASWAMBSKAAYyrA2Q0AOr_MCyfmCjzePwBQHoYFiEwAIkYIjY7BVgvK4S8UViAqS8PQ5gAgpYcIDOgsXHRgsTXpAGkpBdcwMxyDjBdBmC6pGMIC6WehfS6wcBWFUoPTTA1_vwAiHYGGsGMsJ4fP5poMleIpOrNcnddAItEigAWHWLcIi7n5QqmTIiL4YYuwEgYSBRkRmkR0qRqEDtkDMfj8d6cL0AZlKsAF89o8-xSR9fqwAHF0eQjTT-5xoIGOFajq5ghYrBCoTC9u08yZJIWOO2eB7FFJ28BOyExAtJC5oCjRR23kL4AHlOw1DElhWe1ZjCUt9XLWAYirQYwgwJowEUB8kF8fDfESABaJAURRYikHHRIAB1oCQWRZESUgkAaBomKQHAcESUxV3PS0j1aW96htWE4PaWkDzFCUr2hUTjX6NxfAtKwvWCGZ6kdKQiGWGh21TD9qwkw9RnYE87WrfBCEgGAGSwJl2wvHAZJvdT2lArAIOMKDyBg1ZqwOaQ0XMZzRP82AbRRcFIVk08xPgvUDSKOIwvvAsNWfE5DMtMF3hzfZwvmULBnQJoMBGWNd32ftoCwLN5WQS5ZhgW5jGAHzllWTLBjwfswAAOSoBooQfdseoUHKaoVDpCtisLqtquU8vy2BQDYBRfB3AA6GJiouLrZlTCMgJjKQsAEPT13TTNFqmksy1iZLdoQsA6x5RtH1EVtJBOeTYFxBhVn0XBVPqVz0HdT0sV2zESgAVgrPkAHZYYADj5dH0aXWHp025H_vymHinhpGAE4EYxhcSZR3HYZXWZ8faUr2DNbBIaQRr3BeAtmlG-YvF8IbRCK2YcAF5skMCSr6g1a9boKw5zN2yyFBO0wh3bO6JaSlLRHzJt0vYb71mrdIRE0bQObsBp1AldrYOrfTTDNbSIBl131vbYFoBq1h-qoSkzJ6attk1HwMCqLBOA20xlipYOPQ4AzBhYDAgrFfhbdgYopdZRQGjq6Zzn6BgV0SABuIA&theme=dark).

Expected Result: Time label should be displayed under the bars only.
