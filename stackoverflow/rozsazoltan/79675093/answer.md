# Stack Overflow Question 79675093 — Answers

- Question ID: 79675093
- Question title: Can't locate why a component is still visible despite a div being on top of it
- Question URL: https://stackoverflow.com/questions/79675093/cant-locate-why-a-component-is-still-visible-despite-a-div-being-on-top-of-it
- Question author: user30863519
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79675102
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79675093/cant-locate-why-a-component-is-still-visible-despite-a-div-being-on-top-of-it/79675102#79675102
- Question author: user30863519

### Answer Markdown

You didn't raise it using `z-index`, so even though the red fixed element was created earlier, it ended up logically behind the later-created `div.example`.

If the `div.test` was added second, it will be on top if neither element has a `z-index` set.

* [Demo: `div.test` comes second](https://reactplayground.vercel.app/#N4IgLgziBcBmCGAbCBTANCAbrK1QEsA7AExQA8A6AK1xHwFsAHAewCcwACAQUcY9lbN6HAOQUA9D0bUIZEQB1CDFuw4AlFPADGnAUNGtNOhUqZtOwDlsPwwKNc2acAvv0HCRNnQFpiQ8VqI+CiEYCaKWsyEEJyRofBEKKwcALwcfloArvQhYBQA5ihgAKKIKDmhAEIAngCSxAAUno5hAJQRUTEcgk6pVjZ2Dk4NcWAJhEnthD15hiRJDYoc6kZ51pp2peW5i4TLyxraeQDKYKz4OgCyzKRoS-uEmYiId3v7hzoU67YoWxVgDSkU2WU1aIAwUhkZBgdDMqg+uncBlWIgA3IplOYOMcAO74MBaAAWbn0nlW3ggeIJhLRikU5BUnFICCeukyhB0+Ci3F4DUYgkYEFaHGA9ziXQA2kSUFoANYoYhoDioMAAYUJMvlxAAun0ERRMqhTj8GghkChWui3uLOIT4CQyur7YU+hMyGqNXKFakAHwi+7LFXqzUKhpuj0h4iW+7OK33QxgTKsPa7fYcAA8xHwmCsiHgEAgADl4DkUiIpCIfQH9pns7n80WSygy+QS4wypXq2n04SAEw+47KMocQ3wQrp8R9qtvNPLdN5gBGKEQ09ns-TEEY9oHVKJHCpxOZ8FZyrA1TKE8326769x+KJN7XUSdhEKKWAdodKBfhWcj9n0pesQ76AVqf4zmu+yBA2xalmSRwUruNL-ss4irpBE6Lsu6FrumjA4ZBAAqGrKkhHD4BAGZXoQPrAKB3oAPyiFEIgcNAzGwLAIjOJeW40RQ-4TvhN4TlmmAEXOYn-tBBawc2Ih2DEJiQae57NsAlgLtosr5II7LEOxZLECISosBA+JcoQhmwPgZAKiZ5HREU7EAAwcM44Frj6onZgRPnifc0aEOBijiOIHAADLMPkHBgMwVidMwZQdNESUoBQiDRU0AASy6ZQlqUdkF4IgDEalfAWMIUAuYB7KKbywFEYAUvgABeKDsb2hj0FazggB5QA) (Without a custom `z-index`, the browser places elements on the Z-axis based on their order in the HTML.)
* [Demo: with `z-index`](https://reactplayground.vercel.app/#N4IgLgziBcBmCGAbCBTANCAbrK1QEsA7AExQA8A6AK1xHwFsAHAewCcwACAQUcY9lbN6HAOQUA9D0bUIZEQB1CDFuw4AlFPADGnAUNGtNOhUqZtOwDlsPwwKNc2acAvv0HCRNnQFpiQ8VqI+CiEYCaKWsyEEJyRofBEKKwcALwcfloArvQhYBQA5ihgAKKIKDmhAEIAngCSxAAUno5hAJQRUTEcgk6pVjZ2Dk4NcWAJhEnthD15hiRJDYoc6kZ51pp2peW5i4TLyxraeQDKYKz4OgCyzKRoS-uEmYiId3v7hzoU67YoWxVgDSkU2WU1aIAwUhkZBgdDMqg+uncBlWIgA3IplOYOMcAO74MBaAAWbn0nlW3ggeIJhLRikU5BUnFICCeukyhB0+Ci3F4DUYgkYEFaHGA9ziXQA2kSUFoANYoYhoDioMAAYUJMvlxAAun0ERRMqhTj8GghkChWui3uLOIT4CQyur7YU+hMyGqNXKFakAHwi+7LFXqzUKhpuj0h4iW+7OK33QxgTKsPa7fYcAA8xHwmCsiHgEAgADl4DkUiIpCIfQH9pns9W04F80WSygy3YYiY02mYtUyilgJYAEbaWX5QTs4jQZHEERKlgQfFcwhTkSwfBkBWzjhEFVTgAMSoAXrV5mQpwBGDjOZz1jg+9PiLOYKtvNO1nONgvF0sicglxhlJWt7LOmhIAEw+scyhlBwhrwIUD7gS+XY1nmg4oIgyEoTWECMPakFUkSHBUsSzLwKyypgL2KAPrh+HATWuL4kSDFplETqEIU-Z2g6KAcYUN6vthyzSl6xD9qJWqCcJDZ5l+LZll4YAUoRNKsRw4hYShD5oRhWldumjD6ShAAqGrKqp24QBmdGED6wCSd6AD8ohRCIHArswsCwCIzi0XhdkUAxD5GbeD5Pvp4XZlh0aEIJijiOIHAADLMPkHBgMwVidMwZQdNEuUoBQiBpU0AASGEldlBWAbF4IgD2ZRfAWMIUIOYB7KKbywFEykLoeKBTmBhj0FazggNeQA) (With the `z-index`, forced the element to be in front on the Z-axis.)

[![illustration for z-index auto property][1]][1]

* [CSS: `z-index: auto` property](https://developer.mozilla.org/en-US/docs/Web/CSS/z-index#auto)

  [1]: https://i.sstatic.net/0kLgrnJC.png
