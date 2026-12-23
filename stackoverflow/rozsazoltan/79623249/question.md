# Stack Overflow Question 79623249

- Question ID: 79623249
- Title: How can the peer class be used not only on sibling elements but also within nested child elements?
- URL: https://stackoverflow.com/questions/79623249/how-can-the-peer-class-be-used-not-only-on-sibling-elements-but-also-within-nest
- Question author: Rafael Fontana
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

The style for the label element itself applies but for the styled radio button it doesn't. as far as I could troubleshoot it's because the peer class can't be directly applied to nested elements but I believe there must be some workaround.

Can't get this to work:

https://play.tailwindcss.com/q2CNd9zkjp

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <fieldset class="space-y-2">
      <legend class="text-sm text-gray-700 mb-1">Select Priority</legend>

      <label class="group block cursor-pointer">
        <input type="radio" name="priority" value="Low" class="peer hidden" checked />
        
        <div class="flex items-center gap-3 p-3 rounded border border-gray-500 bg-transparent
                    group-hover:border-blue-400 peer-checked:border-blue-500 peer-checked:bg-blue-900 transition-all">

          <!-- Outer Radio -->
          <div class="w-5 h-5 flex items-center justify-center rounded-full border-2
                      border-gray-400 peer-checked:border-blue-500 transition-colors">
            <!-- Inner Dot -->
            <div class="w-2.5 h-2.5 rounded-full bg-blue-500 scale-0 peer-checked:scale-100 transition-transform"></div>
          </div>

          <span class="text-sm">Low</span>
        </div>
      </label>

      <label class="group block cursor-pointer">
        <input type="radio" name="priority" value="Medium" class="peer hidden" />
        <div class="flex items-center gap-3 p-3 rounded border border-gray-500 bg-transparent
                    group-hover:border-blue-400 peer-checked:border-blue-500 peer-checked:bg-blue-900 transition-all">
          <div class="w-5 h-5 flex items-center justify-center rounded-full border-2
                      border-gray-400 peer-checked:border-blue-500 transition-colors">
            <div class="w-2.5 h-2.5 rounded-full bg-blue-500 scale-0 peer-checked:scale-100 transition-transform"></div>
          </div>
          <span class="text-sm">Medium</span>
        </div>
      </label>

      <label class="group block cursor-pointer">
        <input type="radio" name="priority" value="High" class="peer hidden" />
        <div class="flex items-center gap-3 p-3 rounded border border-gray-500 bg-transparent
                    group-hover:border-blue-400 peer-checked:border-blue-500 peer-checked:bg-blue-900 transition-all">
          <div class="w-5 h-5 flex items-center justify-center rounded-full border-2
                      border-gray-400 peer-checked:border-blue-500 transition-colors">
            <div class="w-2.5 h-2.5 rounded-full bg-blue-500 scale-0 peer-checked:scale-100 transition-transform"></div>
          </div>
          <span class="text-sm">High</span>
        </div>
      </label>
    </fieldset>

<!-- end snippet -->
