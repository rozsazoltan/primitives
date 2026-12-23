# Stack Overflow Question 79425072

- Question ID: 79425072
- Title: adb command with remote ipv6 address
- URL: https://stackoverflow.com/questions/79425072/adb-command-with-remote-ipv6-address
- Question author: Lu Le
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

how can I use adb command with ipv6 address? I am using bash or zsh shell, and I am sure that remote adb server is up 


cmd:

    adb -H ffff:1111:1111:1:1:111:111:111 -P 27231 devices

result:

```
* cannot start server on remote host
adb: failed to check server version: cannot connect to daemon at tcp:xxxxxxxxx
```
