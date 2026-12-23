# Stack Overflow Question 79425072 — Answers

- Question ID: 79425072
- Question title: adb command with remote ipv6 address
- Question URL: https://stackoverflow.com/questions/79425072/adb-command-with-remote-ipv6-address
- Question author: Lu Le
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79425092
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79425072/adb-command-with-remote-ipv6-address/79425092#79425092
- Question author: Lu Le

### Answer Markdown

To use adb with an IPv6 address, you need to properly format the address. Since expects an IPv6 address to be enclosed in square brackets ([]):

```
adb -H [ffff:1111:1111:1:1:111:111:111] -P 27231 devices
```

* [IPv6 address text notation with prefix: inside or outside square brackets?](https://serverfault.com/a/1026469/1202004)
