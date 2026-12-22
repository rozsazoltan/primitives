# Stack Overflow Question 76435887 — Answers

- Question ID: 76435887
- Question title: What do input min and max actually do?
- Question URL: https://stackoverflow.com/questions/76435887/what-do-input-min-and-max-actually-do
- Question author: user22009348
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76442931
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76435887/what-do-input-min-and-max-actually-do/76442931#76442931
- Question author: user22009348

### Answer Markdown

You understood correctly that you can narrow down the range of the input value using the `min` and `max` attributes. You just provided the date in the wrong format. Since you created a "datetime-local" type input field, the minimum and maximum values need to be in the standard ISO 8601 format: `yyyy-mm-ddThh:mm`, such as `1970-01-01T23:59`.

#### Example

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-html -->

    <form>
      <div>
        <label for="number">number</label>
        <input type="number" name="" min="1000" max="2000">
      </div>

      <div>
        <label for="range">range</label>
        <input type="range" name="range" id="rangeInput" min="-4" max="10" step="2">
        <output id="rangeValue"></output>
      </div>

      <div>
        <label for="date">date</label>
        <input type="date" name="date" min="2023-05-09" max="2023-06-08">
      </div>

      <div>
        <label for="time">time</label>
        <input type="time" name="time" min="12:00" max="14:00">
      </div>

      <div>
        <label for="datetime-local">datetime-local</label>
        <input type="datetime-local" name="datetime-local" min="2023-05-09T00:00" max="2023-06-08T00:00">
      </div>

      <div>
        <label for="week">week</label>
        <input type="week" name="week" min="2023-W12" max="2023-W14">
      </div>

      <input style="display: none;" name="disable-form" required>
    
      <button type="submit">Test</button>
    </form>

<!-- language: lang-css -->

    div {
      margin: 5px;
    }

<!-- language: lang-js -->

    // Just show value of range
    const value = document.querySelector("#rangeValue")
    const input = document.querySelector("#rangeInput")
    value.textContent = input. Value
    input.addEventListener("input", (event) => {
      value.textContent = event.target.value
    })

<!-- end snippet -->

### More information

* [Global Date(Time) Formats for HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats#examples) - MDN Docs
* [Attributes for \<input type="number">](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/number#validation) - MDN Docs
* [Attributes for \<input type="date">](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/date#validation) - MDN Docs
* [Attributes for \<input type="datetime-local">](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/datetime-local#validation) - MDN Docs

### Warning

> **As a general rule, don't trust anything that users enter into forms.** Filling out forms online is complicated and tedious, and it is easy for users to enter wrong data or data in the wrong format. In addition, malicious folks are well-versed in the art of entering specific strings of executable code into form fields (for example, SQL or JavaScript). If you're not careful about handling these types of inputs, it could either execute harmful code on your site or delete your databases. See [SQL injection](https://developer.mozilla.org/en-US/docs/Learn/Server-side/First_steps/Website_security#sql_injection) for a good example of how this could happen.
>
> Read more: [Sanitize form input](https://developer.mozilla.org/en-US/docs/Web/Security#sanitize_form_input)<br>
> by MDN Docs
