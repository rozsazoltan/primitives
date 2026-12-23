# Stack Overflow Question 76912815

- Question ID: 76912815
- Title: unable to set property disable to a button
- URL: https://stackoverflow.com/questions/76912815/unable-to-set-property-disable-to-a-button
- Question author: Amrmsmb
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

as shown in the below posted code, i am developing a child-component, in it i created a button and i want to add `disable` property.
given the code below, the `disable` property is underlined with red color and the error message says:

	Type '"isDigitizePolygonDisabled"' is not assignable to type 'Booleanish | undefined'

please let me know how to set `disable` property correctly
**code**:

	<template>
    <button id="idDigitizePolygonBtn" class="digitizePolygonBtn" disabled='isDigitizePolygonDisabled'>
        <slot></slot>
      </button>
	</template>

	<script lang="ts">
	import { ref } from 'vue'

	let isDigitizePolygonDisabled = ref(true)
	export default {
		data() {
			return {
				isDigitizePolygonDisabled
			}
		},
		props: {
			isDigitizePolygonDisabled: { 
				type: Boolean,
				required: true
		},
	}
	</script>

**update**:

	when i use the code posted below, vs-code underlines `isDigitizePolygonBtnDisabled` and gives an error messages says:
	
	`duplicate key isDigitizePolygonBtnDisabled`
	
	how to solve it please
	<template>
    <button id="idDigitizePolygonBtn" class="clsDigitizePolygonBtn" :disabled="isDigitizePolygonBtnDisabled">
        <slot></slot>
    </button>
	</template>

	<script lang="ts">
	import { defineComponent } from 'vue'

	export default defineComponent({
		setup(props) {
		   return {
			isDigitizePolygonBtnDisabled: props.isDigitizePolygonBtnDisabled,
		} 
		},
		props: {
			isDigitizePolygonBtnDisabled: {
				type: Boolean,
				required: true,
				default: false,
			},
		},
	});
	</script>
