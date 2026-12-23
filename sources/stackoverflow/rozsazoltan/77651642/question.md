# Stack Overflow Question 77651642

- Question ID: 77651642
- Title: Javascript submit button not working in VueJS table
- URL: https://stackoverflow.com/questions/77651642/javascript-submit-button-not-working-in-vuejs-table
- Question author: Darreck Bercasio
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How to trigger the submit button when the <kbd>Enter</kbd> key is pressed on the keyboard. The <kbd>Enter</kbd> key works perfectly fine from the first textbox to the last textbox.

When I press <kbd>Enter</kbd> in the last textbox, the focus goes to the submit button. However, my problem is that the submit button does not work when using the <kbd>Enter</kbd> key.

In contrast, the submit button works perfectly fine with a mouse click. I would like to be able to submit using the <kbd>Enter</kbd> key as well.

**main.js**
```
key: {
	enter: function (self, focusable, e) {
	  if (e.which === 13) {
		e.preventDefault();
  
		// Find the index of the current element in the focusable list
		const currentIndex = focusable.index(self);
  
		// Calculate the index of the next element to focus
		let nextIndex = currentIndex + 1;
  
		// If it's the last element in the row, focus on the submit button
		if (nextIndex >= focusable.length) {
		  const submitButton = $("button[type='submit']");
		  if (submitButton.length > 0) {
			submitButton.focus(); // Trigger the click event on the    submit button
			return false; // Prevent further processing
		  }
		}
  
		// Focus on the next element and select its content if applicable
		focusable.eq(nextIndex).focus().select();
  
		// If the focused element is a checkbox, toggle its state
		if (focusable.eq(nextIndex).is(":checkbox")) {
		  focusable.eq(nextIndex).prop("checked", function(i, value) {
			return !value;
		  });
		}
  
		return false;
	  }
	},
},
```

**template** (submit button)
```
<v-container
  v-if="init && init.permissionToEdit"
  fluid
  class="ma-0 pa-0 mt-3 d-flex flex-column align-center"
>
  <v-btn
    x-small
    @click="onSubmitEditClick"
  >
    Submit
  </v-btn>
</v-container>
```

I've tried changing the focus, but the output remains the same.

![enter image description here](https://i.sstatic.net/1snbm.png)

![enter image description here](https://i.sstatic.net/OmCF9.png)
