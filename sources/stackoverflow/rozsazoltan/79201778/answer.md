# Stack Overflow Question 79201778 — Answers

- Question ID: 79201778
- Question title: Customizing Intellisense style in VSCode
- Question URL: https://stackoverflow.com/questions/79201778/customizing-intellisense-style-in-vscode
- Question author: David542
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79211291
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79201778/customizing-intellisense-style-in-vscode/79211291#79211291
- Question author: David542

### Answer Markdown

I'm not entirely sure about the exact formatting, only that there are different ways to "manipulate" the original CSS classes in VSCode. I wrote an example in response to this. My intention was purely to help, so if it doesn't work or there's an issue with the solution, please let me know. It's just that such detailed messages can't be left in a comment.

<hr>

Maybe you're looking for an add-on like this: [vscode-custom-css](https://marketplace.visualstudio.com/items?itemName=be5invis.vscode-custom-css) or [apc-extension](https://marketplace.visualstudio.com/items?itemName=drcika.apc-extension)

### Customize Hint Layout with `vscode-custom-css`

1. Open `settings.json`
2. Added following config:
   ```˙
   "vscode_custom_css.imports": [
     "file:///path/to/your/custom.css"
   ]
3. Create your customize layout to added `custom.css` file
4. Enable custom CSS in VSCode from <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>P</kbd>: `Reload Custom CSS and JS`

##### Example CSS

You can look up the VSCode UI elements in the source code here:
* [microsoft/vscode (github.com)](https://github.com/microsoft/vscode)
* [microsoft/vscode CSS filelist (github.com)](https://github.com/search?q=repo%3Amicrosoft%2Fvscode+path%3A*.css&type=code)
* [microsoft/vscode `suggest.css` (github.com)](https://github.com/microsoft/vscode/blob/9508be851891834c4036da28461824c664dfa2c0/src/vs/editor/contrib/suggest/browser/media/suggest.css#L4)

```css
/* Background color */
.monaco-editor .suggest-widget {
    background-color: #2c2c2c !important;
    border-radius: 8px !important;
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.4) !important;
}

/* Text color */
.monaco-editor .suggest-widget .monaco-list .monaco-list-row {
    color: #ffffff !important;
    padding: 10px 15px !important;
}

/* Highlight selected item */
.monaco-editor .suggest-widget .monaco-list .monaco-list-row.focused {
    background-color: #3c5a99 !important;
    color: #ffffff !important;
}

/* Custom icon size */
.monaco-editor .suggest-widget .suggest-widget-icon {
    width: 20px !important;
    height: 20px !important;
}
```
