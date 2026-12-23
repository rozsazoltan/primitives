# Stack Overflow Question 79864980 — Answers

- Question ID: 79864980
- Question title: Computed list not updating correctly when merging reactive and non‑reactive arrays
- Question URL: https://stackoverflow.com/questions/79864980/computed-list-not-updating-correctly-when-merging-reactive-and-non-reactive-arra
- Question author: Sheikh ShihabAhamed
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79865138
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79864980/computed-list-not-updating-correctly-when-merging-reactive-and-non-reactive-arra/79865138#79865138
- Question author: Sheikh ShihabAhamed

### Answer Markdown

I created a minimal reproduction of the behavior. There is a `documents` array that is not reactive, and a `Recent` array that is deeply reactive.

In this case, the `allActivities` computed value only updates when the reactive `Recent.value` changes; documents does not trigger a reactive update.

* [Vue SFC Playground](https://play.vuejs.org/#eNqVVdtu2zAM/RXOL3GAxO5lT6lTLC06YAPWDd3e6j44Np2qkSVDltMWQf59pHyJ06YDBgSILiTP4SEpb71FWQabGr2ZF1WpEaWFCm1dgkzUah57toq9y1iJotTGwhYM5hNIdVHWFjPYQW50ASMKMLqIVazCEG61mhpMUis2CJlO6wKVrSAxJnmNVapVZQfHc7iPFVBgkc3gdAJ1hWZGW5UUOIPRQooURxPgcFrN4L41PCHT9BHTNdLuBHYPRGUXq4eOxF1H4A5TwjlEb8/mnIw/gD97B3+ll+/Bzz4CH3fo150+JNRSKFoc4CdSLpidsAJZgU5O3x/D/BLugyDoBZoA7RrCwSaRNe5RfiRmDUlF9UI6yGvlaAL9Mzefqaq6WKIZw5aTJJevQmUg1CEDvmuIWbOyKAuW5sCiQQ5y8vaJGZFkH+AyBqxY0CgUVLpAn9acBf0FIoP5fE6ijdmeiQOIHPxPHdCYSmBro1xKQxYuSM/nAMSxOArSRmGENkabOXQxg7ZsFPv0ggWJplN41mZdQa5N2xgTUNq6fV+FJgjT0xIDqVf+6LqNVJdZQrWbUZ90oC5Pagj6RWEzVCQYbSwWpSRrJ1+UiU2rY/R4frmQEvaKRyEdtZdkB5sp8aFxZPXf1c+D2Rpfm1uSww0se77xZc3I903R9t6NmANv8q/KRFEAkbf3vX6k+MmBKQ3Rdh+b5wd2u3Z0+KotFZ35Cp9dQ/Qoy9pasvqS0rSvCalr4cZnTDiu17nRo7AxHpIMmeUR1iirRur/ZshIA4pvEKJwULp+3a2icFBmb0IvKPVNLlbBU6UVPbOuI2OPh15IND9Lxqci0rPThCSlpdTP392ZNTVOunOnypHzp+qFz2Lvl0HKbYOx19/ZxKzQNtc3v2/xhdb9ZaGzWpL1Py7vkHq+bjqFza5qlRHtgZ1j+819IIRa/aluXiyqqkuKibp5cPaxR58Kfh4/Sn1P9zz43M2Rt/sL/0Yp5g==)

Assuming that only Recent can contain records that can be unchecked, the problem shouldn't occur. The issue can only happen if documents contains records with `checked: 0` - which shouldn't be the case. I think at this point you should check the items in `documents`.
