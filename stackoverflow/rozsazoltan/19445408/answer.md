# Stack Overflow Question 19445408 — Answers

- Question ID: 19445408
- Question title: How to restrict user to type 10 digit numbers in input element?
- Question URL: https://stackoverflow.com/questions/19445408/how-to-restrict-user-to-type-10-digit-numbers-in-input-element
- Question author: Vivek Kumar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77773200
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/19445408/how-to-restrict-user-to-type-10-digit-numbers-in-input-element/77773200#77773200
- Question author: Vivek Kumar

### Answer Markdown

We can create event handlers and reusable functions to detect specific input fields based on the CSS classes assigned to them. This way, adding the `phone` class to a new input field is sufficient to apply our validation to it.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    /**
     * Sets up validation with an event listener for the provided input field.
     * Validation:
     * - Accepts only numbers (see regex: /\D/g)
     * - Truncates to a length of 10 characters
     * - Displays a warning if the phone number is less than 10 characters
     * - Adds a 'valid' attribute to the input field if it meets all the rules
     */
    function checkInputPhoneValidation(element) {
      let phoneNumber = element.value.replace(/\D/g, ''); // Filter to numbers
      if (phoneNumber.length > 10) {
        phoneNumber = phoneNumber.substr(0, 10); // Keep only the first 10 digits
      }
      element.value = phoneNumber;

      // Display warning if the phone number is less than 10 characters
      const warningElement = element.parentNode.querySelector('span.warning');
      if (phoneNumber.length < 10 && phoneNumber.length > 0) {
        if (!warningElement) {
          const warning = document.createElement('span');
          warning.textContent = 'The phone number should consist of 10 digits.';
          warning.style.color = 'red';
          warning.classList.add('warning');
          element.parentNode.appendChild(warning);
        }
        element.removeAttribute('valid'); // Remove 'valid' attribute if not meeting rules
        // or can use: element.setAttribute('valid', 'false');
      } else if (phoneNumber.length < 10 && element.hasAttribute('required') && element.getAttribute('required').toLowerCase() !== 'false') {
        element.removeAttribute('valid');
        // or can use: element.setAttribute('valid', 'false');
      } else {
        if (warningElement) {
          warningElement.remove();
        }
        element.setAttribute('valid', 'true'); // Add 'valid' attribute if meeting rules
      }
    }

    function addInputPhoneValidation(element) {
      element.addEventListener('input', function () {
        checkInputPhoneValidation(this);
      });
    }

    /**
     * Querying all input fields with the 'phone' class
     * and associating an event listener with each of them.
     */
    const phoneElements = document.querySelectorAll('input.phone');
    phoneElements.forEach((phoneElement) => {
      addInputPhoneValidation(phoneElement);
      // Perform initial validation without triggering the input event
      checkInputPhoneValidation(phoneElement);
    });

    /**
     * Function to log the 'phoneElements' to the console
     * - JUST DEBUG FUNCTION
     */
    function logPhoneElements() {
      document.querySelectorAll('input.phone').forEach((e) => console.log(e, `- Valid? ${isValidInputPhone(e)}`));
    }

    /**
     * Function to check if the input phone field is valid
     * - The input element to check
     * - True if valid, false otherwise
     */
    function isValidInputPhone(element) {
      if (element.hasAttribute('required') && element.getAttribute('required').toLowerCase() !== 'false') {
        return element.value.length === 10 && Boolean(element.getAttribute('valid'));
      } else {
        return Boolean(element.getAttribute('valid'));
      }
    }

    /**
     * Submit function that checks if all input phone fields are valid
     */
    function submitForm() {
      const phoneElements = Array.from(document.querySelectorAll('input.phone')); // NodeList to Array
      let allValid = true;

      const hasNotValidInputPhone = phoneElements.find((element) => !isValidInputPhone(element));
      if (hasNotValidInputPhone !== undefined) {
        allValid = false;
      }

      if (allValid) {
        console.log('Request successfully sent!');
        // Here you can continue with the actual submission or perform other operations
      } else {
        console.log('Submit unsuccessful. Please ensure all fields are filled in correctly.');
      }
    }

<!-- language: lang-css -->

    div {
      margin: 10px;
    }

<!-- language: lang-html -->

    <button onclick="logPhoneElements()">Display the HTML code of the input elements</button>

    <div>
       <label>Required</label>
       <input type="text" class="phone" required />
    </div>
    <div>
      <label>Required</label>
      <input type="text" class="phone" required="true" />
    </div>
    <div>
      <label>Optional</label>
      <input type="text" class="phone" />
    </div>
    <div>
      <label>Optional</label>
      <input type="text" class="phone" required="false" />
    </div>

    <button onclick="submitForm()">Submit</button>

<!-- end snippet -->

By default, after the execution of the `forEach` and the initial check, the HTML code looks like this. Following this, due to the input event listeners, the validation is rerun on the respective input field with every keystroke.

```
<input type="text" class="phone" required></input> - Valid? false
<input type="text" class="phone" required="true"></input> - Valid? false
<input type="text" class="phone" valid="true"></input> - Valid? true
<input type="text" class="phone" required="false" valid="true"></input> - Valid? true
```
