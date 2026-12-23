# Stack Overflow Question 79675093

- Question ID: 79675093
- Title: Can't locate why a component is still visible despite a div being on top of it
- URL: https://stackoverflow.com/questions/79675093/cant-locate-why-a-component-is-still-visible-despite-a-div-being-on-top-of-it
- Question author: user30863519
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Here is code to reproduce:

```
import React from 'react';
import Switch from 'react-switch';

export function App(props) {
  const [checked, setChecked] = React.useState(false);
  const handleChange = nextChecked => {
    setChecked(nextChecked);
  };

  return (
    <div className='App'>
      <div
        className='test'
        style={{ background: 'red', position: 'fixed', inset: 0 }}
      ></div>
      <div className='example'>
        <h2>Simple usage</h2>
        <label>
          <span>Switch with default style</span>
          <Switch
            onChange={handleChange}
            checked={checked}
            className='react-switch'
          />
        </label>
        <p>
          The switch is <span>{checked ? 'on' : 'off'}</span>.
        </p>
      </div>
    </div>
  );
}
 
```

You can see even though the red div being on top of the switch, the switch is still visible.

[Demo](https://reactplayground.vercel.app/#N4IgLgziBcBmCGAbCBTANCAbrK1QEsA7AExQA8A6AK1xHwFsAHAewCcwACAQUcY9lbN6HAOQUA9D0bUIZEQB1CDFuw4AlFPADGnAUNGtNOhUqZtOwDlsPwwKNc2acAvv0HCRNnQFpiQ8VqI+CiEYCaKWsyEEJyRofBEKKwcALwcfloArvQhYBQA5ihgAKKIKDmhAEIAngCSxAAUno5hAJQRUTEcgk6pVjZ2Dk4NcWAJhEnthD15hiRJDYoc6kZ51pp2peW5i4TLyxraeQDKYKz4OgCyzKRoS-uEmYiId3v7hzoU67YoWxVgDSkU2WU1aIAwUhkZBgdDMqg+uncBlWIgA3IplOYOMcAO74MBaAAWbn0nlW3ggeIJhLRikU5BUnFICCeukyhB0+Ci3F4DUYgkYEFaHGA9ziXQA2kSUFoANYoYhoDioMAAYUJMvlxAAun0ERRMqhTj8GghkChWui3uLOIT4CQyur7YU+hMyGqNXKFakAHwi+7LFXqzUKhpuj0h4iW+7OK33QxgTKsPa7fYcAA8xHwmCsiHgEAgADl4DkUiIpCIfQH9pns9W04F80WSygy3YYiY02mYtUyilgJYAEbaWX5QTs4jQZHEERKlgQfFcwhTkSwfBkBWzjhEFVTgAMHGcznrHB96fEWcwVbeadrOcbBeLpZE5BLjDKlZPy3ThIATD7jmUMoOENeBCnPP9ry7Gs80HFBECg6CawgRh7QAqkiQ4KliWZeBWWVMBexQc8ULQr8a1xfEiXItMoidQhCn7O0HRQejCmPG8kOWaUvWIfseK1DiuIbPNHxbMsvDACkMJpGiOHERDoPPWD4MUrt00YNToIAFQ1ZUZO3CAM1IwgfWAATvQAflEKIRA4FdmFgWARGcEjUNMihyPPTST3PS81L87NEOjQgOMUcRxA4AAZZh8g4MBmCsTpmDKDpohSlAKEQWKmgACXg7KkvSj8QvBEAezKL4CxhChBzAPZRTeWAoikhcAC8UCnX9DHoK1nBAI8gA)

I tried inspecting switch and looking for `z-index` on computed tab but can't find it. How to debug such situations, why I can't find the `z-index`?

How to fix this issue?
